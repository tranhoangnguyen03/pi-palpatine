const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const sourcePath = path.join(root, 'extensions', 'palpatine.ts');
const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pi-palpatine-extension-'));
const outPath = path.join(outDir, 'palpatine.mjs');

process.on('exit', () => fs.rmSync(outDir, { recursive: true, force: true }));

let source = fs.readFileSync(sourcePath, 'utf8');
source = source
  .replace(/import type \{[^;]+\} from '@earendil-works\/pi-coding-agent';\n/, '')
  .replace(/type CommandContext[\s\S]*?};\n\n/, '')
  .replace(/type TimerHandle[\s\S]*?};\n\n/, '')
  .replace(/type CommandMeta[\s\S]*?;\n/, '')
  .replace(/ as \{ COMMANDS: CommandMeta\[\] \}/g, '')
  .replace(/: Buffer \| string/g, '')
  .replace(/: TimerHandle/g, '')
  .replace(/: Error/g, '')
  .replace(/ \| undefined/g, '')
  .replace(/: CommandMeta\[\]/g, '')
  .replace(/: string\[\]/g, '')
  .replace(/: string/g, '')
  .replace(/: number/g, '')
  .replace(/: Promise<string>/g, '')
  .replace(/: RunCliDeps/g, '')
  .replace(/: CommandContext/g, '')
  .replace(/: any/g, '')
  .replace(/: \(value\) => void/g, '')
  .replace(/: ExtensionAPI/g, '')
  .replace(/: ExtensionCommandContext/g, '')
  .replace(/ as CommandContext/g, '')
  .replace(/\?:/g, ':')
  .replace(/\bconst COMMANDS = \[/, 'const COMMANDS = [');

fs.writeFileSync(outPath, source);
const result = spawnSync(process.execPath, ['--check', outPath], { encoding: 'utf8' });
if (result.status !== 0) {
  process.stderr.write(result.stderr || result.stdout);
  process.exit(result.status || 1);
}

const text = fs.readFileSync(sourcePath, 'utf8');
if (!/export default function palpatineExtension/.test(text) || !/registerCommand/.test(text)) {
  throw new Error('extension must export default registration function and call registerCommand');
}

console.log('extension validation passed');
