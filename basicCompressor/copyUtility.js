const fs = require("node:fs");
const path = require("node:path");
const { pipeline } = require("node:stream/promises");

const source = process.argv[2];
if (!source) {
    console.error("No source file provided!");
    process.exit(1);
}

const dest = path.resolve(source) + ".copied";

async function copyFile(source) {
    try {
        await fs.promises.mkdir(path.dirname(dest), { recursive: true });
        await pipeline(
            fs.createReadStream(source),
            fs.createWriteStream(dest)
        );
        console.log("File copied to:", dest);
    } catch (error) {
        console.error("Error copying file:", error.message);
        throw error;
    }
}

copyFile(source).catch(() => {
    process.exitCode = 1;
});
