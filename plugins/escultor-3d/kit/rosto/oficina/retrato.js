// O QUE É DESTA PESSOA E DESTA FOTO, lido de retrato.json. Todo arquivo da oficina lê daqui.
import { existsSync, readFileSync } from 'node:fs';
const E = globalThis.process?.env ?? {}; export const R = JSON.parse(readFileSync(new URL('./retrato.json', import.meta.url), 'utf8'));
export const TEM = Object.fromEntries(['rugas', 'pomo', 'assimetria'].map((k) => [k, +(E[k.toUpperCase()] ?? R.tem?.[k] ?? 1)]));
// a letra da grade, para o ffmpeg: a primeira que existir; nenhuma, o ffmpeg escolhe
export const FONTE = (() => { const f = [E.FONTE, 'C:/Windows/Fonts/arialbd.ttf', '/System/Library/Fonts/Supplemental/Arial Bold.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'].find((c) => c && existsSync(c)); return f ? `fontfile='${f.replace(':', '\\:')}':` : ''; })();
