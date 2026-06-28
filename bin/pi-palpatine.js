#!/usr/bin/env node
const { route } = require('../lib/palpatine');

function formatOutput(output) {
  if (output == null || output === '') return '';
  if (typeof output === 'string') return output;
  return JSON.stringify(output, null, 2);
}

Promise.resolve(route(process.argv.slice(2)))
  .then(output => {
    const text = formatOutput(output);
    if (text) process.stdout.write(text + '\n');
  })
  .catch(error => {
    process.stderr.write((error && error.stack) || String(error));
    process.stderr.write('\n');
    process.exitCode = 1;
  });
