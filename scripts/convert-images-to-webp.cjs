const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const root = path.resolve("public/images");
const supported = new Set([".png", ".jpg", ".jpeg"]);

async function getImages(dir) {
  const entries = await fs.promises.readdir(dir, { withFileTypes: true });
  let files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      files.push(...await getImages(fullPath));
    } else if (supported.has(path.extname(entry.name).toLowerCase())) {
      files.push(fullPath);
    }
  }

  return files;
}

async function main() {
  const files = await getImages(root);

  let converted = 0;
  let skipped = 0;
  let failed = 0;
  let originalBytes = 0;
  let outputBytes = 0;

  console.log(`Found ${files.length} images.\n`);

  for (const file of files) {
    const output = file.replace(/\.(png|jpe?g)$/i, ".webp");
    const originalSize = fs.statSync(file).size;

    if (fs.existsSync(output)) {
      console.log(`SKIP: ${path.relative(root, file)} (WebP already exists)`);
      skipped++;
      continue;
    }

    try {
      await sharp(file)
        .rotate()
        .webp({
          quality: 82,
          alphaQuality: 100,
          effort: 5
        })
        .toFile(output);

      const webpSize = fs.statSync(output).size;

      originalBytes += originalSize;
      outputBytes += webpSize;
      converted++;

      const reduction = ((1 - webpSize / originalSize) * 100).toFixed(1);

      console.log(
        `OK: ${path.relative(root, file)} | ` +
        `${(originalSize / 1024).toFixed(0)} KB -> ` +
        `${(webpSize / 1024).toFixed(0)} KB | ${reduction}%`
      );
    } catch (error) {
      console.error(`FAILED: ${file}`, error.message);
      failed++;
    }
  }

  console.log("\n--- CONVERSION SUMMARY ---");
  console.log(`Converted: ${converted}`);
  console.log(`Skipped: ${skipped}`);
  console.log(`Failed: ${failed}`);
  console.log(`Original size: ${(originalBytes / 1024 / 1024).toFixed(2)} MB`);
  console.log(`WebP size: ${(outputBytes / 1024 / 1024).toFixed(2)} MB`);
  console.log(
    `Saved: ${((originalBytes - outputBytes) / 1024 / 1024).toFixed(2)} MB`
  );
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
