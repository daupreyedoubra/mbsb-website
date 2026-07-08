// One-off maintenance script: normalizes public/images/gallery into the
// mbsb-01.jpg..mbsb-NN.jpg convention expected by lib/event-data.ts GALLERY.
// Run with: node scripts/optimize-gallery.js
const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");

const galleryDir = path.join(__dirname, "..", "public", "images", "gallery");
const backupDir = path.join(__dirname, "..", "originals-backup", "gallery");

async function main() {
  const files = fs
    .readdirSync(galleryDir)
    .filter((f) => /\.(jpe?g|png)$/i.test(f))
    .sort();

  if (files.length === 0) {
    console.log("No gallery images found.");
    return;
  }

  fs.mkdirSync(backupDir, { recursive: true });

  for (let i = 0; i < files.length; i++) {
    const original = files[i];
    const originalPath = path.join(galleryDir, original);
    const newName = `mbsb-${String(i + 1).padStart(2, "0")}.jpg`;
    const newPath = path.join(galleryDir, `__${newName}`);

    fs.copyFileSync(originalPath, path.join(backupDir, original));

    let quality = 82;
    let buffer;
    for (let attempt = 0; attempt < 6; attempt++) {
      buffer = await sharp(originalPath)
        .rotate()
        .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
        .jpeg({ quality, mozjpeg: true })
        .toBuffer();
      if (buffer.length <= 400 * 1024 || quality <= 55) break;
      quality -= 6;
    }

    fs.writeFileSync(newPath, buffer);
    fs.unlinkSync(originalPath);
    console.log(`${original} -> ${newName} (${Math.round(buffer.length / 1024)}KB, q${quality})`);
  }

  // Drop the temp "__" prefix used to avoid name collisions during the rename pass.
  for (const file of fs.readdirSync(galleryDir)) {
    if (file.startsWith("__")) {
      fs.renameSync(path.join(galleryDir, file), path.join(galleryDir, file.slice(2)));
    }
  }

  console.log(`Done. ${files.length} photos optimized. Originals backed up to ${backupDir}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
