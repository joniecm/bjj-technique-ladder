#!/usr/bin/env node
// Walidacja danych kursu i plików strony (bez zależności, Node 20+).
// Uruchom: node scripts/validate.mjs   — kod wyjścia 1, gdy coś jest nie tak.
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const site = join(root, 'site');
const errors = [], warnings = [];
const err = m => errors.push(m), warn = m => warnings.push(m);

/* 1. index.html odwołuje się tylko do istniejących plików */
const html = readFileSync(join(site, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script\s+src="([^"?#]+)[^"]*"/g)].map(m => m[1]);
if (!scripts.length) err('index.html: brak skryptów <script src>');
for (const s of scripts) if (!/^https?:/.test(s) && !existsSync(join(site, s))) err(`index.html: brak pliku site/${s}`);
for (const id of ['tabs', 'path', 'thead', 'screen', 'shd', 'vid', 'ytp', 'vmsg', 'sbody', 'tl', 'sact', 'flist', 'detail', 'v-plan', 'v-zasady']) {
  if (!html.includes(`id="${id}"`)) err(`index.html: brak elementu #${id}`);
}

/* 2. dane: wczytanie plików tak, jak robi to przeglądarka */
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ['course.js', 'data.js']) {
  try { vm.runInContext(readFileSync(join(site, f), 'utf8'), ctx, { filename: f }); }
  catch (e) { err(`${f}: błąd składni lub wykonania: ${e.message}`); }
}
const W = ctx.window;
const { TECH = [], LESSONS = [], VIDEOS = [], CHAPTERS = [], PLANS = {}, RULES = [] } = W;
const toSec = t => String(t).split(':').reduce((a, x) => a * 60 + Number(x), 0);
const VID = new Map();

/* filmy */
VIDEOS.forEach((v, i) => {
  const [n, id, dur, en, pl, ch, kind] = v;
  if (n !== i + 1) err(`VIDEOS[${i}]: numer ${n}, oczekiwano ${i + 1}`);
  if (!/^[\w-]{11}$/.test(id)) err(`VIDEOS[${i}]: nieprawidłowy identyfikator YouTube „${id}”`);
  if (VID.has(id)) err(`VIDEOS: powtórzony film ${id}`);
  if (!/^\d+:\d{2}$/.test(dur)) err(`VIDEOS ${id}: zły czas „${dur}”`);
  if (!en || !pl) err(`VIDEOS ${id}: brak tytułu`);
  if (!CHAPTERS.some(c => c.ch === ch)) err(`VIDEOS ${id}: nieznany rozdział ${ch}`);
  if (!['tech', 'cwicz', 'zasada', 'omow', 'plan'].includes(kind)) err(`VIDEOS ${id}: nieznany rodzaj „${kind}”`);
  VID.set(id, toSec(dur));
});
const inVideo = (id, t, where) => {
  if (!VID.has(id)) { err(`${where}: nieznany film ${id}`); return false; }
  if (!(t >= 0 && t <= VID.get(id))) { err(`${where}: czas ${t}s poza filmem (${VID.get(id)}s)`); return false; }
  return true;
};

/* lekcje i rozdziały */
for (const c of CHAPTERS) if (c.lesson && !LESSONS.some(l => l.n === c.lesson)) err(`CHAPTERS ${c.ch}: nieznana lekcja ${c.lesson}`);
for (const l of LESSONS) if (!CHAPTERS.some(c => c.lesson === l.n)) err(`LESSONS ${l.n}: brak rozdziału`);

/* techniki i fragmenty */
const TAGS = ['krok', 'blad', 'podsum', 'cwicz', 'zasada'];
const RESERVED = ['techniki', 'plan', 'zasady', 'settings', 'sidebar', 'customize', 'upgrade', 'downloads'];
const ids = new Set();
let frags = 0;
for (const t of TECH) {
  const w = `technika „${t.id}”`;
  if (!/^[a-z0-9-]+$/.test(t.id || '')) err(`${w}: id może mieć tylko małe litery, cyfry i myślniki`);
  if (RESERVED.includes(t.id)) err(`${w}: id zarezerwowane`);
  if (ids.has(t.id)) err(`${w}: powtórzone id`); ids.add(t.id);
  if (!LESSONS.some(l => l.n === t.lesson)) err(`${w}: nieznana lekcja ${t.lesson}`);
  for (const k of ['cat', 'name', 'en', 'sum', 'when', 'next']) if (!t[k] || !String(t[k]).trim()) err(`${w}: puste pole ${k}`);
  for (const k of ['cues', 'errs', 'drills']) if (!Array.isArray(t[k]) || !t[k].length) err(`${w}: pusta lista ${k}`);
  if (!Array.isArray(t.frags) || t.frags.length < 2) err(`${w}: za mało fragmentów`);
  (t.frags || []).forEach((f, i) => {
    frags++;
    const fw = `${w}, fragment ${i + 1}`;
    if (!TAGS.includes(f.tag)) err(`${fw}: nieznany rodzaj „${f.tag}”`);
    if (!f.cap) err(`${fw}: brak opisu`);
    if (inVideo(f.v, f.s, fw) && inVideo(f.v, f.e, fw) && !(f.s < f.e)) err(`${fw}: start ${f.s}s nie jest przed końcem ${f.e}s`);
    if (f.e - f.s > 300) warn(`${fw}: fragment dłuższy niż 5 minut (${f.e - f.s}s)`);
    for (const c of f.c || []) if (!t.cues[c]) err(`${fw}: brak wskazówki nr ${c}`);
    for (const x of f.x || []) if (!t.errs[x]) err(`${fw}: brak błędu nr ${x}`);
  });
}
for (const l of LESSONS) if (!TECH.some(t => t.lesson === l.n)) warn(`lekcja ${l.n} nie ma technik`);

/* plany treningu i zasady */
for (const [n, p] of Object.entries(PLANS)) {
  if (!LESSONS.some(l => l.n === +n)) err(`PLANS ${n}: nieznana lekcja`);
  inVideo(p.v, p.t, `PLANS ${n}`);
  if (!p.d?.length || !p.s?.length) err(`PLANS ${n}: brak drillingu albo sparingu ukierunkowanego`);
}
for (const r of RULES) {
  if (!r.title || !r.body?.length) err(`RULES ${r.id}: brak treści`);
  for (const s of r.src || []) inVideo(s[0], s[1], `RULES ${r.id}`);
}

/* raport */
console.log(`Filmy: ${VIDEOS.length} · lekcje: ${LESSONS.length} · techniki: ${TECH.length} · fragmenty: ${frags} · zasady: ${RULES.length}`);
for (const w of warnings) console.log(`::warning::${w}`);
if (errors.length) {
  for (const e of errors) console.log(`::error::${e}`);
  console.error(`\n${errors.length} błędów walidacji.`);
  process.exit(1);
}
console.log('Walidacja OK.');
