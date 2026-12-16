// Three Quiet Rooms — entrypoint for the grader.
//
// The playable game is a single self-contained page under game/, with
// stills under screenshots/. This script stages both folders into the
// output directory (MAKEFUN_OUTPUT_DIR, or /output by default) and then
// asks the vendored make.fun library to describe the staged tree in
// dossier.json. It never touches the network and needs no install:
// Node's type stripping runs the erasable TypeScript as-is.
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  buildDossier,
  DossierError,
  type DossierCaps,
} from "./vendor/makefun-game.ts";

const here = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Mirror one folder of the repository into the output tree, if present.
function mirror(name: string): void {
  const from = join(here, name);
  if (!existsSync(from)) return;
  cpSync(from, join(outputDir, name), { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
mirror("game");
mkdirSync(join(outputDir, "screenshots"), { recursive: true });
mirror("screenshots");

// Size and count limits for the hand-in, exactly as the bounty allows.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, "dossier.json"), dossier);
  console.log(`Three Quiet Rooms staged in ${outputDir}`);
} catch (error) {
  if (error instanceof DossierError) {
    console.error(`dossier refused: ${error.message}`);
    process.exitCode = 1;
  } else {
    throw error;
  }
}
