import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const dir = { bxs: 'solid', bxl: 'logos', bx: 'regular' }
export default function Icon({ n, a = '' }) {
  const svg = readFileSync(join(process.cwd(), 'node_modules/boxicons/svg', dir[n.split('-')[0]], `${n}.svg`), 'utf8')
  return <span className={`i ${a}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg.slice(svg.indexOf('<svg')) }} />
}
