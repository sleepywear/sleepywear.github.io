// Records each screenshot in public/media in capture/manifest.json: where it came from, how,
// its size and SHA-256. scripts/verify-media.mjs checks the files against it.
import { readFile, readdir, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import sharp from 'sharp'
const commit = process.env.IOS_COMMIT
if (!/^[0-9a-f]{40}$/.test(commit ?? '')) throw new Error('Set IOS_COMMIT to the full ios commit')
const device = process.env.DEVICE || 'iPhone 17 Pro'
const assets = []
for (const output of (await readdir('public/media')).sort()) {
  const bytes = await readFile(`public/media/${output}`)
  const { width, height } = await sharp(bytes).metadata()
  const [, name, look] = output.match(/^ios-(.+)-(light|dark)\.png$/)
  const args = ['-demo', ...(name === 'welcome' ? [] : ['-tab', name.split('-')[0]])]
  if (name === 'sleep-estimated') args.push('-night', '2')
  if (name.endsWith('-bottom')) args.push('-scrollBottom', 'YES')
  assets.push({
    repository: 'sleepywear/ios',
    commit,
    source:
      name === 'welcome'
        ? `welcome screen on a fresh install, ${look} appearance`
        : `sample-data mode (${args.join(' ')}), ${look} appearance`,
    output,
    method: `scripts/capture-ios.sh (${device} simulator, xcrun simctl io screenshot, sips -Z 1200)`,
    sha256: createHash('sha256').update(bytes).digest('hex'),
    bytes: bytes.length,
    width,
    height,
  })
}
await writeFile('capture/manifest.json', JSON.stringify({ version: 1, assets }, null, 2) + '\n')
console.log(`Recorded ${assets.length} screenshots from sleepywear/ios ${commit}`)
