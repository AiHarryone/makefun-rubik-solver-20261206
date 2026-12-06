// Rubik's Cube solver for make.fun's "Build the best Rubik's Cube solver, 6 December 2026" bounty.
//
// Two-phase (Kociemba) as cubejs 1.3.2 implements it (cube.mjs, twophase.mjs; MIT, NOTICE), driven past the
// house baseline's single 22-move answer: each instance gets a fixed search-node budget and the shortest
// solution found inside 20 moves first, then inside 22, is written. The budget counts nodes, never the clock,
// so two executions answer byte for byte the same.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Per-instance node budget. The whole set must fit one wall of 60 s: 3.2e7 nodes per instance keeps the
// 10-instance run near a third of it on the grader's slower CPU, and the budget is what bounds the work.
const NODES = 32_000_000;

initTables();
const ids = readdirSync(I).sort();
for (const id of ids) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  let best = null;
  for (const maxLength of [20, 22]) {
    const { moves } = solve(cube, { maxLength, nodes: NODES });
    if (moves) {
      best = moves;
      break;
    }
  }
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (best ?? []).map(moveName).join(' ') + '\n');
}
