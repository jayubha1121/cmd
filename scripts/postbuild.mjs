// After `next build` (static export -> ./out): copy .env files into ./out for cPanel.
import { cpSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const out = join(root, "out");

if (!existsSync(out)) {
  console.error("postbuild: ./out not found. Did `next build` succeed?");
  process.exit(1);
}

for (const file of [".env", ".env.production"]) {
  if (existsSync(join(root, file))) {
    cpSync(join(root, file), join(out, file));
    console.log(`postbuild: copied ${file} -> out/${file}`);
  }
}
console.log("postbuild: done. Upload everything inside ./out to cPanel public_html.");
