// app.js
// Node.js File Handling & Streaming Tool

const fs = require('fs');
const path = require('path');

/*
----------------------------------------------------
1. SAFE PATH HANDLING USING PATH MODULE
----------------------------------------------------
*/
const inputFilePath = path.join(__dirname, 'input.txt');
const outputFilePath = path.join(__dirname, 'output.txt');

/*
----------------------------------------------------
2. READ LARGE FILE USING STREAMS
----------------------------------------------------
*/
console.log('--- Reading large file using stream ---');

const readStream = fs.createReadStream(inputFilePath, {
    encoding: 'utf8',
    highWaterMark: 1024 // Read in 1 KB chunks
});

readStream.on('data', (chunk) => {
    console.log(`Chunk received (${chunk.length} bytes)`);
});

readStream.on('end', () => {
    console.log('Finished reading the file.\n');
});

readStream.on('error', (error) => {
    console.error('Error while reading file:', error);
});

/*
----------------------------------------------------
3. COPY FILE USING PIPE
----------------------------------------------------
*/
console.log('--- Copying file using pipe ---');

const readStreamCopy = fs.createReadStream(inputFilePath);
const writeStreamCopy = fs.createWriteStream(outputFilePath);

readStreamCopy.pipe(writeStreamCopy);

writeStreamCopy.on('finish', () => {
    console.log('File copied successfully.\n');
});

/*
----------------------------------------------------
4. DISPLAY FILE METADATA USING fs.Stats
----------------------------------------------------
*/
console.log('--- File Metadata ---');

fs.stat(inputFilePath, (error, stats) => {
    if (error) {
        console.error('Error getting file stats:', error);
        return;
    }

    console.log('File Size:', stats.size, 'bytes');
    console.log('Is File:', stats.isFile());
    console.log('Created On:', stats.birthtime);
    console.log('Last Modified:', stats.mtime, '\n');
});

/*
----------------------------------------------------
5. WATCH FILE CHANGES
----------------------------------------------------
*/
console.log('--- Watching file for changes ---');

fs.watch(inputFilePath, (eventType, filename) => {
    if (filename) {
        console.log(`File change detected: ${eventType}`);
    }
});
