import type { EngineInterface, Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { VANCOUVER } from './vancouver.js'

// Dusk meadow: warm plum sky, amber horizon, dark grass, drifting fireflies.
const { theme, problems } = makeColors({
  label: 'Firefly meadow',
  only: 'dark',
  roles: { accent: '#e0a84e', danger: '#d2654f', success: '#8fb36a', warning: '#e0a84e', pro: '#b08ac8' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1c1820',
        'surface-1': '#241f29',
        'surface-2': '#2b2531',
        'surface-3': '#302a36',
        'text-primary': '#f4ecdf',
        'text-secondary': '#d6cabb',
        'text-muted': '#b2a698',
      },
    },
  },
})

// Morandi milk tea: soft browns on warm cream, still and calm.
const milk = makeColors({
  label: 'Morandi milk tea',
  only: 'light',
  roles: { accent: '#8f7468', danger: '#a8483c', success: '#5e7a4e', warning: '#a3742e', pro: '#7d6488' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#e6d8cb',
        'surface-1': '#efe5db',
        'surface-2': '#f8f2ec',
        'text-primary': '#120c08',
        'text-secondary': '#1e1610',
        'text-muted': '#2a2018',
      },
    },
  },
})

const LEVELS = 6

function rand(seed: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

function scene(level: number): string {
  const count = 8 + level * 7
  let flies = ''
  for (let i = 0; i < count; i++) {
    const x = Math.round(40 + rand(i + 1) * 1520)
    const y = Math.round(330 + rand(i + 101) * 520)
    const r = (4.5 + rand(i + 201) * 3.5).toFixed(1)
    const dur = (9 + rand(i + 301) * 10).toFixed(1)
    const delay = (-rand(i + 401) * 18).toFixed(1)
    const blink = (2.6 + rand(i + 501) * 3).toFixed(1)
    const path = i % 3
    flies += `<g class="f p${path}" style="animation-duration:${dur}s;animation-delay:${delay}s"><circle cx="${x}" cy="${y}" r="${(Number(r) * 4).toFixed(1)}" fill="url(#glow)" class="b" style="animation-duration:${blink}s;animation-delay:${delay}s"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffe9a8" class="b" style="animation-duration:${blink}s;animation-delay:${delay}s"/></g>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#191526"/>
<stop offset="0.45" stop-color="#3a2a44"/>
<stop offset="0.72" stop-color="#7a4a4f"/>
<stop offset="0.86" stop-color="#b9774f"/>
</linearGradient>
<radialGradient id="glow">
<stop offset="0" stop-color="#ffe08a" stop-opacity="0.8"/>
<stop offset="1" stop-color="#ffe08a" stop-opacity="0"/>
</radialGradient>
<radialGradient id="sun" cx="0.78" cy="0.86" r="0.35">
<stop offset="0" stop-color="#f2b56b" stop-opacity="0.45"/>
<stop offset="1" stop-color="#f2b56b" stop-opacity="0"/>
</radialGradient>
</defs>
<style>
.f { animation-name: drift; animation-iteration-count: infinite; animation-timing-function: ease-in-out; }
.p1 { animation-name: drift2; }
.p2 { animation-name: drift3; }
.b { animation-name: blink; animation-iteration-count: infinite; animation-timing-function: ease-in-out; opacity: 0.8; }
@keyframes drift { 0%,100% { transform: translate(0px,0px); } 50% { transform: translate(40px,-30px); } }
@keyframes drift2 { 0%,100% { transform: translate(0px,0px); } 50% { transform: translate(-35px,-20px); } }
@keyframes drift3 { 0%,100% { transform: translate(0px,0px); } 50% { transform: translate(20px,25px); } }
@keyframes blink { 0%,100% { opacity: 0.35; } 50% { opacity: 0.95; } }
</style>
<rect width="1600" height="1000" fill="url(#sky)"/>
<rect width="1600" height="1000" fill="url(#sun)"/>
<path d="M0 820 C220 760 420 800 640 780 C900 755 1150 800 1600 770 L1600 1000 L0 1000 Z" fill="#2a2a2c"/>
<path d="M0 870 C260 830 520 880 800 850 C1080 820 1320 870 1600 845 L1600 1000 L0 1000 Z" fill="#1d2120"/>
<path d="M0 930 C300 905 600 945 900 920 C1200 895 1400 935 1600 915 L1600 1000 L0 1000 Z" fill="#151816"/>
${flies}
</svg>`
}

const LEAF = 'M 0 -50 L 8 -35 L 17 -40 L 13 -14 L 25 -29 L 30 -19 L 44 -23 L 40 -7 L 50 -3 L 26 17 L 29 27 L 4 22 L 5 50 L -5 50 L -4 22 L -29 27 L -26 17 L -50 -3 L -40 -7 L -44 -23 L -30 -19 L -25 -29 L -13 -14 L -17 -40 L -8 -35 Z'
const LEAF_COLORS = ['#c9a29a', '#b98d73', '#a7b29c', '#c4a18b', '#b48f8f', '#a58979']

function milkScene(level: number, mid = 0.85, side = 0.4): string {
  const count = 4 + level * 3
  let leaves = ''
  let keys = ''
  for (let i = 0; i < count; i++) {
    const x = Math.round(30 + rand(i + 11) * 1480)
    const y = Math.round(40 + rand(i + 111) * 900)
    const size = (0.4 + rand(i + 211) * 0.35).toFixed(2)
    const dur = (24 + rand(i + 311) * 18).toFixed(1)
    const delay = (-rand(i + 411) * 40).toFixed(1)
    const sway = Math.round(60 + rand(i + 511) * 90) * (i % 2 === 0 ? 1 : -1)
    const turn = Math.round(180 + rand(i + 611) * 360) * (i % 3 === 0 ? -1 : 1)
    const color = LEAF_COLORS[i % LEAF_COLORS.length] ?? '#a58979'
    const top = -y - 60
    const bottom = 1084 - y
    keys += `@keyframes l${i}{0%{transform:translate(0px,${top}px) rotate(0deg)}50%{transform:translate(${sway}px,${Math.round((top + bottom) / 2)}px) rotate(${Math.round(turn / 2)}deg)}100%{transform:translate(0px,${bottom}px) rotate(${turn}deg)}}`
    leaves += `<g transform="translate(${x},${y}) scale(${size})"><g class="lf" style="animation-name:l${i};animation-duration:${dur}s;animation-delay:${delay}s"><path d="${LEAF}" fill="${color}" opacity="0.42"/></g></g>`
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1536 1024" preserveAspectRatio="xMidYMid slice"><style>.lf{animation-iteration-count:infinite;animation-timing-function:linear}.steam{animation:puff 6s ease-in-out infinite;transform-box:fill-box;transform-origin:center bottom}@keyframes puff{0%,100%{transform:translate(0px,0px) scale(1);opacity:.85}50%{transform:translate(6px,-14px) scale(1.08);opacity:.5}}${keys}</style>${VANCOUVER}<defs><linearGradient id="fog" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f3ece6" stop-opacity="${side}"/><stop offset="0.24" stop-color="#f3ece6" stop-opacity="${mid}"/><stop offset="0.76" stop-color="#f3ece6" stop-opacity="${mid}"/><stop offset="1" stop-color="#f3ece6" stop-opacity="${side}"/></linearGradient></defs><rect width="1536" height="1024" fill="url(#fog)"/>${leaves}</svg>`
}

function milkLook(level: number, soft = false): ThemeSetArgs {
  return {
    colors: milk.theme,
    backdrop: { scene: `${soft ? 'milksoft' : 'milktea'}-${level}`, glass: false },
  }
}

function levelOf(percent: number | undefined): number {
  const p = percent ?? 0
  return Math.max(0, Math.min(LEVELS - 1, Math.floor(p / (100 / LEVELS))))
}

function look(level: number): ThemeSetArgs {
  return { colors: theme, backdrop: { scene: `meadow-${level}`, glass: false } }
}

let current = -1
let mode = 'meadow'

async function apply($: EngineInterface): Promise<void> {
  const bad = [...problems, ...milk.problems].find(line => line.startsWith("Desktop won't paint"))
  if (bad !== undefined) {
    $.ui.toast(bad)
  }
  let set
  if (mode === 'milktea' || mode === 'milksoft') {
    const { context } = await $.session.usage()
    current = levelOf(context.percent)
    try {
      set = await $.theme.set(milkLook(current, mode === 'milksoft'))
    } catch (error) {
      $.ui.log(String(error))
      const { style: _unused, ...plain } = milkLook(current, mode === 'milksoft')
      set = await $.theme.set(plain)
    }
  } else {
    const { context } = await $.session.usage()
    current = levelOf(context.percent)
    set = await $.theme.set(look(current))
  }
  $.ui.status(set.isDrawn ? undefined : set.reason)
}

export const register: Register = on => {

  on('session.start', async ($, e, next) => {
    const saved = await $.store.get('look')
    mode = saved === 'meadow' || saved === 'milktea' ? saved : 'milksoft'
    await $.command.register({ name: 'meadow', description: '背景換成螢火蟲草原' })
    await $.command.register({ name: 'milktea', description: '背景換成莫蘭迪奶茶色（霧 85%，字最清楚）' })
    await $.command.register({ name: 'milksoft', description: '背景換成莫蘭迪奶茶色（霧 72%，風景較明顯）' })
    await apply($)
    return next(e)
  })

  on('command.run', { command: 'meadow' }, async $ => {
    mode = 'meadow'
    await $.store.set('look', mode)
    await apply($)
    return { text: '已換成螢火蟲草原' }
  })

  on('command.run', { command: 'milksoft' }, async $ => {
    mode = 'milksoft'
    await $.store.set('look', mode)
    await apply($)
    return { text: '已換成奶茶色溫哥華（霧 72% 版）' }
  })

  on('command.run', { command: 'milktea' }, async $ => {
    mode = 'milktea'
    await $.store.set('look', mode)
    await apply($)
    return { text: '已換成奶茶色溫哥華（霧 85% 版）' }
  })

  on('session.measure', async ($, e, next) => {
    const { context } = await $.session.usage()
    const level = levelOf(context.percent)
    if (level !== current) {
      current = level
      await $.theme.set(mode === 'meadow' ? look(level) : milkLook(level, mode === 'milksoft'))
    }
    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const name = String(e.props.scene ?? '')
    const { Svg } = $.ui.resolve(e)
    if (name.startsWith('milksoft-')) {
      const lv = Number(name.slice(9)) || 0
      return <Svg source={milkScene(lv, 0.72, 0.28)} alt="奶茶色調的溫哥華：雪山、市中心與海灣，楓葉慢慢飄落" />
    }
    if (name.startsWith('milktea-')) {
      const lv = Number(name.slice(8)) || 0
      return <Svg source={milkScene(lv)} alt="奶茶色調的溫哥華：雪山、市中心與海灣，楓葉慢慢飄落" />
    }
    if (!name.startsWith('meadow-')) {
      return next(e)
    }
    const level = Number(name.slice(7)) || 0
    return <Svg source={scene(level)} alt="黃昏草原上螢火蟲慢慢飄" />
  })
}
