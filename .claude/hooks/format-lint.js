// PostToolUse hook: format the file Claude just edited with Prettier (default options).
const { execFileSync } = require('node:child_process')
const fs = require('node:fs')
const path = require('node:path')

const EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.jsx', '.json', '.css', '.html'])

let input = ''
process.stdin.on('data', (chunk) => (input += chunk))
process.stdin.on('end', () => {
  const filePath = JSON.parse(input || '{}').tool_input?.file_path
  if (!filePath || !EXTENSIONS.has(path.extname(filePath)) || !fs.existsSync(filePath)) return

  // Use the Prettier installed in the file's own package (client or server).
  for (let dir = path.dirname(filePath); dir !== path.dirname(dir); dir = path.dirname(dir)) {
    const bin = path.join(dir, 'node_modules', 'prettier', 'bin', 'prettier.cjs')
    if (fs.existsSync(bin)) {
      try {
        execFileSync(process.execPath, [bin, '--write', filePath], { stdio: 'ignore' })
      } catch {
        // Unparseable file: leave it as written.
      }
      return
    }
  }
})
