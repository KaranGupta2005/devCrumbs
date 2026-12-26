const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { Transform } = require("node:stream");
const { pipeline } = require("node:stream/promises");

const source = process.argv[2];
if (!source) {
    console.error("Source file not provided");
    process.exit(1);
}

const dest = path.resolve(source) + ".trans";

async function transformFile(source) {
    try {
        await fs.promises.mkdir(path.dirname(dest), { recursive: true });

        const hasher = crypto.createHash("sha256");

        // A passthrough Transform that feeds chunks into the hasher as they flow
        const hashTransform = new Transform({
            transform(chunk, _encoding, callback) {
                hasher.update(chunk);
                callback(null, chunk);
            }
        });

        await pipeline(
            fs.createReadStream(source),
            hashTransform,
            fs.createWriteStream(dest)
        );

        const hash = hasher.digest("hex");
        console.log(`Copied to: ${dest}`);
        console.log(`SHA-256:   ${hash}`);
    } catch (error) {
        console.error("Error transforming the file:", error.message);
        throw error;
    }
}

transformFile(source).catch(() => {
    process.exitCode = 1;
});
