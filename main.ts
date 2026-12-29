import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), "Whisk 120g flour with 180ml milk, 1 tsp baking soda and 1 tbsp lemon juice, rest 10 minutes, cook on medium-low until bubbles pop and edges look matte, flip once\u2014leave the lumps; they are the fluff.");
