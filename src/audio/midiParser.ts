import { PianolaEvent, PianolaPiece } from '../data/pianolaPieces';

interface RawMidiEvent {
  tick: number;
  type: 'noteOn' | 'noteOff' | 'tempo' | 'sustain';
  note?: number;
  velocity?: number;
  tempoUs?: number;
  sustain?: boolean;
}

function readVLQ(view: DataView, pos: { o: number }): number {
  let val = 0;
  for (let i = 0; i < 4; i++) {
    if (pos.o >= view.byteLength) break;
    const b = view.getUint8(pos.o++);
    val = (val << 7) | (b & 0x7f);
    if ((b & 0x80) === 0) break;
  }
  return val;
}

export function parseMidiToPianolaPiece(buffer: ArrayBuffer, filename: string): PianolaPiece {
  const view = new DataView(buffer);
  if (view.byteLength < 14) {
    throw new Error('Archivo MIDI demasiado pequeño o inválido.');
  }

  const headerId = String.fromCharCode(
    view.getUint8(0),
    view.getUint8(1),
    view.getUint8(2),
    view.getUint8(3)
  );
  if (headerId !== 'MThd') {
    throw new Error('El archivo no tiene una cabecera MIDI válida (MThd).');
  }

  const headerLen = view.getUint32(4);
  const numTracks = view.getUint16(10);
  const division = view.getUint16(12);
  const ticksPerQuarter = division & 0x8000 ? 480 : division || 480;

  let offset = 8 + headerLen;
  const rawEvents: RawMidiEvent[] = [];

  for (let t = 0; t < numTracks && offset + 8 <= view.byteLength; t++) {
    const chunkId = String.fromCharCode(
      view.getUint8(offset),
      view.getUint8(offset + 1),
      view.getUint8(offset + 2),
      view.getUint8(offset + 3)
    );
    const chunkLen = view.getUint32(offset + 4);
    const trackEnd = Math.min(view.byteLength, offset + 8 + chunkLen);
    offset += 8;

    if (chunkId !== 'MTrk') {
      offset = trackEnd;
      continue;
    }

    const pos = { o: offset };
    let tick = 0;
    let runningStatus = 0;

    while (pos.o < trackEnd) {
      const delta = readVLQ(view, pos);
      tick += delta;
      if (pos.o >= trackEnd) break;

      let status = view.getUint8(pos.o);
      if (status < 0x80) {
        status = runningStatus;
      } else {
        pos.o++;
        if (status < 0xf0) runningStatus = status;
      }

      if (status === 0xff) {
        // Meta event
        if (pos.o >= trackEnd) break;
        const metaType = view.getUint8(pos.o++);
        const len = readVLQ(view, pos);
        if (metaType === 0x51 && len === 3 && pos.o + 3 <= trackEnd) {
          const tempoUs =
            (view.getUint8(pos.o) << 16) |
            (view.getUint8(pos.o + 1) << 8) |
            view.getUint8(pos.o + 2);
          rawEvents.push({ tick, type: 'tempo', tempoUs });
        }
        pos.o = Math.min(trackEnd, pos.o + len);
      } else if (status === 0xf0 || status === 0xf7) {
        // SysEx
        const len = readVLQ(view, pos);
        pos.o = Math.min(trackEnd, pos.o + len);
      } else {
        const cmd = status & 0xf0;
        const ch = status & 0x0f;
        if (cmd === 0xc0 || cmd === 0xd0) {
          pos.o += 1;
        } else if (cmd === 0x80 || cmd === 0x90 || cmd === 0xa0 || cmd === 0xb0 || cmd === 0xe0) {
          if (pos.o + 2 > trackEnd) break;
          const d1 = view.getUint8(pos.o++);
          const d2 = view.getUint8(pos.o++);
          if (ch === 9) continue; // Skip GM percussion channel
          if (cmd === 0x90 && d2 > 0) {
            rawEvents.push({ tick, type: 'noteOn', note: d1, velocity: Math.max(0.18, d2 / 127) });
          } else if (cmd === 0x80 || (cmd === 0x90 && d2 === 0)) {
            rawEvents.push({ tick, type: 'noteOff', note: d1 });
          } else if (cmd === 0xb0 && d1 === 64) {
            rawEvents.push({ tick, type: 'sustain', sustain: d2 >= 64 });
          }
        }
      }
    }
    offset = trackEnd;
  }

  rawEvents.sort((a, b) => a.tick - b.tick);

  // Convert ticks to seconds honoring tempo changes
  let currentTempoUs = 500000; // 120 BPM default
  let lastTick = 0;
  let currentSec = 0;

  const openNotes = new Map<number, { startSec: number; velocity: number; sustain?: boolean }>();
  const events: PianolaEvent[] = [];
  let pendingSustain: boolean | undefined;

  for (const ev of rawEvents) {
    const dtTicks = ev.tick - lastTick;
    if (dtTicks > 0) {
      currentSec += (dtTicks / ticksPerQuarter) * (currentTempoUs / 1_000_000);
      lastTick = ev.tick;
    }

    if (ev.type === 'tempo' && ev.tempoUs) {
      currentTempoUs = ev.tempoUs;
    } else if (ev.type === 'sustain') {
      pendingSustain = ev.sustain;
    } else if (ev.type === 'noteOn' && ev.note !== undefined) {
      const keyIndex = Math.max(0, Math.min(87, ev.note - 21));
      const existing = openNotes.get(keyIndex);
      if (existing) {
        events.push({
          timeSec: existing.startSec,
          durationSec: Math.max(0.08, currentSec - existing.startSec),
          keyIndex,
          velocity: existing.velocity,
          sustain: existing.sustain,
        });
      }
      openNotes.set(keyIndex, {
        startSec: currentSec,
        velocity: ev.velocity ?? 0.72,
        sustain: pendingSustain,
      });
      pendingSustain = undefined;
    } else if (ev.type === 'noteOff' && ev.note !== undefined) {
      const keyIndex = Math.max(0, Math.min(87, ev.note - 21));
      const open = openNotes.get(keyIndex);
      if (open) {
        events.push({
          timeSec: open.startSec,
          durationSec: Math.max(0.08, currentSec - open.startSec),
          keyIndex,
          velocity: open.velocity,
          sustain: open.sustain,
        });
        openNotes.delete(keyIndex);
      }
    }
  }

  // Close any remaining held notes
  for (const [keyIndex, open] of openNotes.entries()) {
    events.push({
      timeSec: open.startSec,
      durationSec: Math.max(0.25, currentSec - open.startSec + 0.5),
      keyIndex,
      velocity: open.velocity,
      sustain: open.sustain,
    });
  }

  if (events.length === 0) {
    throw new Error('No se encontraron notas tocables en este archivo MIDI.');
  }

  events.sort((a, b) => a.timeSec - b.timeSec);

  // Trim leading silence so playback starts right away
  const firstTime = events[0].timeSec;
  if (firstTime > 0.3) {
    for (const ev of events) {
      ev.timeSec = Math.max(0.15, ev.timeSec - firstTime + 0.15);
    }
  }

  const maxEnd = events.reduce((m, e) => Math.max(m, e.timeSec + e.durationSec), 4);
  const cleanName = filename.replace(/\.(midi?|MID|MIDI)$/i, '');

  return {
    id: 'custom-midi',
    shortEs: `📂 ${cleanName.slice(0, 14)}`,
    shortEn: `📂 ${cleanName.slice(0, 14)}`,
    titleEs: `📂 Archivo MIDI: ${cleanName}`,
    titleEn: `📂 MIDI File: ${cleanName}`,
    descEs: `Tu propio archivo MIDI (${events.length} notas) transformado en vivo por el piano metamorfoseador de Julián Carrillo.`,
    descEn: `Your own MIDI file (${events.length} notes) transformed live by Julián Carrillo’s metamorphoser piano.`,
    listenForEs: 'Pulsa "⇄ Comparar: Carrillo ↔ Normal" mientras suena para escuchar cómo cambia tu archivo MIDI.',
    listenForEn: 'Click "⇄ Compare: Carrillo ↔ Normal" while it plays to hear how your MIDI file transforms.',
    historicalContextEs:
      'Este archivo se procesa 100% en tu navegador sin subir nada a ningún servidor. Cada nota MIDI se asigna a su tecla física en el piano de Carrillo.',
    historicalContextEn:
      'This file is parsed 100% locally in your browser—nothing is uploaded. Each MIDI note maps to its physical key on Carrillo’s piano.',
    acousticAnalysisEs:
      'Al mantener las mismas teclas físicas del archivo MIDI original, el piano aplica automáticamente las Leyes de Metamorfosis: en 18 notas por octava cada distancia se comprime a 2/3.',
    acousticAnalysisEn:
      'By keeping the exact physical keys of the original MIDI file, the piano applies Carrillo’s Laws of Metamorphosis automatically: in 18-EDO every interval scales by 2/3.',
    listeningExperimentEs:
      'Prueba cambiar entre Tercios (18), Cuartos (24), Tonos Enteros (6) y Normal (12) mientras suena tu archivo MIDI.',
    listeningExperimentEn:
      'Try switching between Third-Tones (18), Quarter-Tones (24), Whole-Tones (6), and Normal (12) while your MIDI file plays.',
    badges: {
      system: 'MIDI Personalizado',
      yearRef: `${events.length} notas`,
      keyIntervalsEs: 'Metamorfosis en vivo',
      keyIntervalsEn: 'Live metamorphosis',
      carrilloFormula: '100% local en navegador',
    },
    bpm: 120,
    durationSec: Math.ceil((maxEnd + 0.8) * 10) / 10,
    recommendedVariant: 'tercios',
    events,
  };
}
