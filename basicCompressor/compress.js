const fs = require("node:fs");
const path = require("node:path");
const zlib = require("node:zlib");
const { pipeline } = require("node:stream/promises");

const source = process.argv[2];

if (!source) {
    console.error("Usage: node compress.js <source-file>");
    process.exit(1);
}

const dest = path.resolve(source) + ".gz";

async function compressFile(input, output) {
    try {
        await pipeline(
            fs.createReadStream(input),
            zlib.createGzip(),
            fs.createWriteStream(output)
        );
        console.log("Compression complete!");
    } catch (error) {
        console.error("Compression failed:", error.message);
        throw error;
    }
}

compressFile(source, dest).catch(() => {
    process.exitCode = 1;
});
