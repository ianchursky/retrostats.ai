// Every string, price and seed record on the site lives here. Edit this file
// first; components only lay it out.

export const brand = {
  name: 'RETROSTATS',
  title: 'retrostats.ai',
  domain: 'RETROSTATS.AI',
  domainUrl: 'https://example.com',
  status: 'DATA LINK UP',
  version: 'v0.9.3',
  tagline: 'ASK IN PLAIN WORDS. GET THE NUMBERS BACK.',
}

export const banner = {
  title: 'RETROSTATS.AI / ANALYTICS TERMINAL',
  right: 'LINK STABLE / 9600 BAUD',
  lines: [
    'ONE QUESTION. ONE CHART. NO SQL.',
    'CONNECT POSTGRES, STRIPE, GA4 AND 40 MORE SOURCES.',
    'FREE FOREVER: 10,000 EVENTS A MONTH.',
    'ARROWS TO EXPLORE. ENTER TO OPEN.',
  ],
}

export type ArtKey = 'cloud' | 'together' | 'apps' | 'key' | 'display'

export type Usp = {
  id: string
  label: string
  kicker: string
  headline: string[]
  route: string
  art: ArtKey
  caption: string[]
  detail: string[]
}

export const usps: Usp[] = [
  {
    id: 'ask',
    label: 'ASK IN WORDS',
    kicker: 'USP: PLAIN ENGLISH IN',
    headline: ['TYPE A QUESTION. GET A CHART BACK.'],
    route: '[ 01 / QUESTION <-> MODEL <-> CHART ]',
    art: 'display',
    caption: ['NO SQL. NO DRAG-AND-DROP BUILDER.', 'ASK A FOLLOW-UP IN THE SAME SENTENCE.'],
    detail: [
      'RetroStats reads your schema, then answers in the language you already use: "which plan churns the most?" comes back as a chart, a table and the query it ran.',
      'Follow-ups keep the thread. Ask "and last quarter?" and the board updates in place instead of starting over.',
      'Every answer shows its working: the tables, the joins, the filters and the row count, so you can check the number before you quote it.',
    ],
  },
  {
    id: 'live-feeds',
    label: 'LIVE FEEDS',
    kicker: 'USP: ALWAYS CURRENT',
    headline: ['YOUR NUMBERS, REFRESHED EVERY MINUTE.'],
    route: '[ 02 / POSTGRES <-> WAREHOUSE <-> BOARD ]',
    art: 'cloud',
    caption: ['CONNECT ONCE. SYNC FROM THEN ON.', 'POSTGRES, STRIPE, GA4, SHEETS AND 40 MORE.'],
    detail: [
      'Point RetroStats at a read-only connection string and it syncs your tables to its own warehouse. Nothing runs against your production database.',
      'Connectors refresh on a schedule you pick, from every minute to once a day. Charts on a board refresh themselves, so a saved link is never stale.',
      'Syncs are logged to the row: what changed, when, and what it cost. Undo a bad sync without rebuilding the board.',
    ],
  },
  {
    id: 'boards',
    label: 'SHARED BOARDS',
    kicker: 'USP: ONE BOARD, MANY EYES',
    headline: ['SHARE THE BOARD, NOT THE SPREADSHEET.'],
    route: '[ 03 / YOU <-> TEAM <-> BOARD ]',
    art: 'together',
    caption: ['PERMALINKS AND COMMENTS ON ANY CHART.', 'EVERYONE SEES THE SAME NUMBERS.'],
    detail: [
      'Every question becomes a chart you can pin to a board. Send the board as a link and your team sees the same numbers, live, with no export attached.',
      'Comment on a single chart to ask how it was built. The thread keeps the query, the filters and everyone who was signed in at the time.',
      'Boards are permissioned per person or per team, and a read-only link can be revoked at any time without touching the board itself.',
    ],
  },
  {
    id: 'ship',
    label: 'SHIP IT',
    kicker: 'USP: EMBEDS AND APIS',
    headline: ['PUT YOUR CHARTS ANYWHERE WITH ONE LINE.'],
    route: '[ 04 / CHART <-> EMBED <-> API ]',
    art: 'apps',
    caption: ['EMBED ON ANY SITE. READ IT BACK AS JSON.', 'THE SAME NUMBER, IN EVERY ROOM.'],
    detail: [
      'Each chart has an embed snippet that keeps your own colours and fonts, so a board can sit inside your docs or your product without looking pasted in.',
      'The same chart answers on an API: one signed request returns the rows, the summary and the timestamp of the last sync.',
      'Scheduled reports send a board to email or Slack on a cadence you set, so the Monday number arrives without anyone asking for it.',
    ],
  },
  {
    id: 'free-access',
    label: 'FREE ACCESS',
    kicker: 'USP: $0 TO START',
    headline: ['A REAL FREE PLAN. NO CARD. NO TRIAL CLOCK.'],
    route: '[ 05 / SIGN UP <-> CONNECT <-> ASK ]',
    art: 'key',
    caption: ['10,000 EVENTS A MONTH. UNLIMITED CHARTS.', 'THE STRONG MODEL, A DAILY ALLOWANCE.'],
    detail: [
      'The free plan is a real plan: connect three sources, sync them and ask as many questions as you like.',
      'Everyday questions run on the fast house model with no daily cap. The harder ones draw on a daily allowance of our strongest model.',
      'Upgrade only when your data outgrows the free tier, when you need more sources, or when a team needs to share the bill.',
    ],
  },
]

export const menu = {
  nav: [
    { label: 'DOCS', to: '/docs' },
    { label: 'PRICING', to: '/pricing' },
    { label: 'LOG', to: '/changelog' },
  ],
  title: 'WHY RETROSTATS / 5 USPs',
  keyboardReady: 'KEYBOARD READY',
  keyboardHint: '↑↓←→ SELECT / ↵ OPEN',
  readUsp: 'READ THIS USP',
  allShortcuts: 'ALL SHORTCUTS',
  colorLabel: 'COLOR',
  secret: 'SECRET SIGNAL',
}

export const prompt = {
  intro: [
    'what is my mrr this month?',
    'which page actually converts?',
    'ask your numbers anything',
    'no sql. no builder. just ask.',
  ],
  label: 'YOU',
  placeholder: 'type help, or ask about your data',
  send: 'SEND',
  actions: [
    { label: 'EXAMPLES', key: 'E' },
    { label: 'OVERVIEW', key: 'A' },
    { label: 'DOCS', key: 'D', external: true },
    { label: 'START FREE', key: 'G' },
  ],
  sessionTitle: 'SESSION / TTY01',
  back: 'BACK TO USPs',
  clear: 'CLEAR',
  emptyHint: 'NOTHING TO SEND. TYPE HELP TO LIST COMMANDS.',
  thinking: ['CONNECTING TO YOUR WAREHOUSE', 'READING THE SCHEMA', 'WRITING THE QUERY'],
}

export const commands: { name: string; usage?: string; text: string }[] = [
  { name: 'help', text: 'list commands' },
  { name: 'about', text: 'what retrostats is' },
  { name: 'pricing', text: 'plans and prices' },
  { name: 'docs', text: 'list the guides' },
  { name: 'changelog', text: 'recent releases' },
  { name: 'examples', text: 'questions to try' },
  { name: 'color', usage: 'color [orange|amber|green]', text: 'change the phosphor' },
  { name: 'fx', usage: 'fx [on|off]', text: 'scanlines and flicker' },
  { name: 'open', usage: 'open [docs|pricing|changelog|styleguide]', text: 'go to a page' },
  { name: 'shortcuts', text: 'show every key' },
  { name: 'signal', text: '???' },
  { name: 'clear', text: 'clear the session' },
]

export const about = [
  'RETROSTATS.AI IS AN ANALYTICS TOOL YOU TALK TO.',
  'Connect a source, then ask in plain words. It finds the tables, writes the query, plots the answer and shows you the rows behind every chart.',
  'Boards stay live and stay shareable: a permalink, an embed or an API call returns the same number your team is looking at.',
]

export const examples = [
  'which plan churns the most?',
  'show weekly signups for the last 90 days',
  'compare this month to last month by channel',
  'top ten pages by conversion rate',
  'revenue by country, last quarter',
]

export const signal = {
  title: 'INCOMING SIGNAL',
  morse: '-.- . . .--. / .- ... -.- .. -. --.',
  plain: 'KEEP ASKING.',
  note: 'THE LIGHT ON THE BACK OF THE TUBE IS ALWAYS ON. SO IS YOUR DATA LINK.',
}

export type Shortcut = { keys: string[]; label: string; scope: 'ANYWHERE' | 'HOME' | 'PROMPT' }

export const shortcuts: Shortcut[] = [
  { keys: ['↑', '↓'], label: 'SELECT A USP', scope: 'HOME' },
  { keys: ['1', '-', '5'], label: 'JUMP TO A USP', scope: 'HOME' },
  { keys: ['↵'], label: 'OPEN THE SELECTED USP', scope: 'HOME' },
  { keys: ['U'], label: 'READ THIS USP', scope: 'HOME' },
  { keys: ['E'], label: 'EXAMPLES', scope: 'HOME' },
  { keys: ['A'], label: 'OVERVIEW', scope: 'HOME' },
  { keys: ['/'], label: 'FOCUS THE PROMPT', scope: 'HOME' },
  { keys: ['↑', '↓'], label: 'RECALL EARLIER COMMANDS', scope: 'PROMPT' },
  { keys: ['ESC'], label: 'LEAVE THE PROMPT', scope: 'PROMPT' },
  { keys: ['H'], label: 'HOME', scope: 'ANYWHERE' },
  { keys: ['D'], label: 'DOCS', scope: 'ANYWHERE' },
  { keys: ['G'], label: 'PRICING / START FREE', scope: 'ANYWHERE' },
  { keys: ['L'], label: 'CHANGELOG', scope: 'ANYWHERE' },
  { keys: ['C'], label: 'CYCLE COLOR', scope: 'ANYWHERE' },
  { keys: ['F'], label: 'SCANLINES + FLICKER ON/OFF', scope: 'ANYWHERE' },
  { keys: ['K'], label: 'SECRET SIGNAL', scope: 'ANYWHERE' },
  { keys: ['?'], label: 'THIS LIST', scope: 'ANYWHERE' },
  { keys: ['ESC'], label: 'CLOSE AN OVERLAY', scope: 'ANYWHERE' },
]

export type Phosphor = 'orange' | 'amber' | 'green'
export const phosphors: { id: Phosphor; label: string }[] = [
  { id: 'orange', label: 'ORANGE' },
  { id: 'amber', label: 'AMBER' },
  { id: 'green', label: 'GREEN' },
]

export type Doc = { slug: string; title: string; summary: string; body: { h?: string; p?: string; code?: string[] }[] }

export const docs: Doc[] = [
  {
    slug: 'quickstart',
    title: 'QUICKSTART',
    summary: 'Connect a source and ask your first question in two minutes.',
    body: [
      { p: 'RetroStats runs in the browser and in your terminal. Sign in once, connect one database, then ask a question in plain words.' },
      { code: ['$ npm install -g retrostats', '$ retrostats connect postgres://read-only@db/app', '$ retrostats ask "signups per week, last 90 days"'] },
      { h: 'YOUR FIRST QUESTION' },
      { p: 'Type the question the way you would say it out loud. RetroStats reads the schema, proposes the query and waits for you to run it.' },
      { code: ['YOU > which plan churns the most?'] },
      { p: 'The answer arrives as a chart, a table and the SQL it ran. Nothing is written to your database; every connection is read-only.' },
    ],
  },
  {
    slug: 'sources',
    title: 'SOURCES AND SYNC',
    summary: 'Connect a database, a sheet or a billing tool, then keep it fresh.',
    body: [
      { p: 'A source is a read-only connection plus a sync schedule. RetroStats copies the tables you pick into its own warehouse and queries them there.' },
      { code: ['$ retrostats source add stripe --sync hourly', '> SYNCED 12 TABLES / 840,112 ROWS'] },
      { h: 'SCHEDULES' },
      { p: 'Pick every minute, every hour or once a day. Boards refresh themselves after each sync, so a shared link is never out of date.' },
      { h: 'LIMITS' },
      { p: 'The free plan keeps three sources and 10,000 events a month. History is kept for 7 days; paid plans keep it for a year or two.' },
    ],
  },
  {
    slug: 'questions',
    title: 'ASKING QUESTIONS',
    summary: 'Follow-ups, definitions and how to trust the number.',
    body: [
      { p: 'Ask in full sentences. RetroStats keeps the thread, so "and last quarter?" re-runs the same query with the new window.' },
      { code: ['YOU > revenue by country, last quarter', 'YOU > and last quarter?', 'YOU > show it as a share of total'] },
      { h: 'DEFINITIONS' },
      { p: 'Define a metric once (what counts as an active user, when a month starts) and every later question uses it without being told again.' },
      { h: 'CHECKING THE WORK' },
      { p: 'Every chart opens its query, the tables it touched and the row count. If a number looks wrong, the working is one click away.' },
    ],
  },
  {
    slug: 'sharing',
    title: 'BOARDS, EMBEDS AND API',
    summary: 'Send a board, embed a chart, or read it back as JSON.',
    body: [
      { p: 'Pin answers to a board and share the board as a permalink. Viewers see the live numbers, not a snapshot from the day you sent it.' },
      { code: ['$ retrostats share board/q4-revenue --role viewer', '> https://boards.example.com/q4-revenue'] },
      { h: 'EMBEDS' },
      { p: 'Each chart ships an embed snippet that inherits your colours and fonts. Drop it into docs, a product page or an internal wiki.' },
      { h: 'API' },
      { p: 'The same chart answers on the API. One signed request returns the rows, a summary and the time of the last sync.' },
    ],
  },
  {
    slug: 'keyboard',
    title: 'KEYBOARD AND DISPLAY',
    summary: 'Shortcuts, colors and accessibility settings.',
    body: [
      { p: 'Every control on this site has a key. Press ? anywhere to see them all.' },
      { p: 'Press C to cycle the phosphor color and F to turn scanlines and flicker off. If your system asks for reduced motion, they stay off.' },
    ],
  },
]

export type Plan = {
  id: 'free' | 'pro' | 'team'
  name: string
  monthly: number
  yearly: number
  unit: string
  blurb: string
  cta: string
  featured?: boolean
  features: string[]
}

export const plans: Plan[] = [
  {
    id: 'free',
    name: 'FREE',
    monthly: 0,
    yearly: 0,
    unit: 'FOREVER',
    blurb: 'Ask your data all day. Everything you need to find the number.',
    cta: 'START FREE',
    features: ['10,000 EVENTS / MONTH', 'UNLIMITED CHARTS', '3 CONNECTED SOURCES', 'SHARED LINKS AND EMBEDS', '7-DAY HISTORY'],
  },
  {
    id: 'pro',
    name: 'PRO',
    monthly: 18,
    yearly: 15,
    unit: 'PER MONTH',
    blurb: 'For people who check the numbers every morning.',
    cta: 'GO PRO',
    featured: true,
    features: ['EVERYTHING IN FREE', '1,000,000 EVENTS / MONTH', '20 CONNECTED SOURCES', 'SCHEDULED EMAIL REPORTS', '2-YEAR HISTORY'],
  },
  {
    id: 'team',
    name: 'TEAM',
    monthly: 36,
    yearly: 30,
    unit: 'PER SEAT / MONTH',
    blurb: 'Shared boards, shared definitions, one bill.',
    cta: 'START A TEAM',
    features: ['EVERYTHING IN PRO', 'UNLIMITED CONNECTED SOURCES', 'COMMENTS, ROLES AND AUDIT LOG', 'EMBEDS ON YOUR OWN DOMAIN', 'PRIORITY SUPPORT'],
  },
]

export const compare: { row: string; values: [string, string, string] }[] = [
  { row: 'EVENTS / MONTH', values: ['10,000', '1M', '10M / SEAT'] },
  { row: 'CONNECTED SOURCES', values: ['3', '20', 'UNLIMITED'] },
  { row: 'BOARD VIEWERS', values: ['5', 'UNLIMITED', 'UNLIMITED'] },
  { row: 'HISTORY KEPT', values: ['7 DAYS', '2 YEARS', '5 YEARS'] },
  { row: 'SCHEDULED REPORTS', values: ['-', 'DAILY', 'HOURLY'] },
  { row: 'EMBEDS ON YOUR DOMAIN', values: ['-', '3', 'UNLIMITED'] },
]

export const faq = [
  { q: 'IS THE FREE PLAN REALLY FREE?', a: 'Yes. No card, no trial clock. Ten thousand events a month, unlimited charts, three sources.' },
  { q: 'DO YOU WRITE TO MY DATABASE?', a: 'No. Every connection is read-only and RetroStats queries its own copy, never your production tables.' },
  { q: 'DO I NEED TO KNOW SQL?', a: 'No. You ask in plain words. The SQL is still shown under every chart if you want to check or copy it.' },
  { q: 'WHAT HAPPENS TO MY DATA IF I CANCEL?', a: 'Your sources and boards drop back to the free plan. Delete a source and its synced rows are gone within 24 hours.' },
]

export type ChangeTag = 'NEW' | 'IMPROVED' | 'FIXED'
export type Change = { version: string; date: string; title: string; items: { tag: ChangeTag; text: string }[] }

export const changelog: Change[] = [
  {
    version: 'v0.9.3',
    date: '2026-11-10',
    title: 'FOLLOW-UP QUESTIONS',
    items: [
      { tag: 'NEW', text: 'Ask "and last quarter?" to re-run the last chart in place.' },
      { tag: 'IMPROVED', text: 'Boards reload 40% faster after a large sync.' },
      { tag: 'FIXED', text: 'Shared links no longer expire when the owner signs out.' },
    ],
  },
  {
    version: 'v0.9.0',
    date: '2026-10-27',
    title: 'SHARED BOARDS',
    items: [
      { tag: 'NEW', text: 'Invite teammates as viewer, commenter or editor.' },
      { tag: 'NEW', text: 'Team-wide metric definitions, used by every question.' },
      { tag: 'IMPROVED', text: 'Every chart opens with its query and row count attached.' },
    ],
  },
  {
    version: 'v0.8.4',
    date: '2026-10-08',
    title: 'EMBEDS AND API',
    items: [
      { tag: 'NEW', text: 'One snippet embeds any chart in your own colours and fonts.' },
      { tag: 'FIXED', text: 'Large syncs no longer time out after ten minutes.' },
    ],
  },
  {
    version: 'v0.8.0',
    date: '2026-09-15',
    title: 'LIVE SOURCES',
    items: [
      { tag: 'NEW', text: 'Postgres, Stripe, GA4 and Sheets sync on a schedule you pick.' },
      { tag: 'IMPROVED', text: 'The terminal remembers your colour and effects choices.' },
    ],
  },
]

export const notFound = {
  code: 'ERR 404',
  title: 'NO CARRIER',
  text: 'THE LINE WENT QUIET. THAT PAGE IS NOT ON THIS TERMINAL.',
}

export const pricingCopy = {
  title: 'PRICING / 3 PLANS',
  intro: 'START AT $0. UPGRADE WHEN YOUR DATA OUTGROWS THE FREE TIER.',
  monthly: 'MONTHLY',
  yearly: 'YEARLY -17%',
  compareTitle: 'COMPARE PLANS',
  faqTitle: 'QUESTIONS',
  signupTitle: 'RESERVE YOUR SEAT',
  signupLabel: 'EMAIL',
  signupHelp: 'WE SEND ONE EMAIL WHEN YOUR WORKSPACE IS READY.',
  signupDone: 'YOU ARE ON THE LINE. CHECK YOUR INBOX.',
}

// Mirrors the tokens in src/styles.css for the /styleguide page.
export const styleguide = {
  palettes: {
    orange: { ph: '#ff9f2e', 'ph-dim': '#e08a2a', 'ph-faint': '#8a5418', 'ph-ink': '#1c0900', glass: '#0d0703', 'glass-2': '#170b04' },
    amber: { ph: '#ffc23d', 'ph-dim': '#d9a133', 'ph-faint': '#7d5c17', 'ph-ink': '#1d1300', glass: '#0c0903', 'glass-2': '#161005' },
    green: { ph: '#5cff86', 'ph-dim': '#45c967', 'ph-faint': '#1f6b33', 'ph-ink': '#021a08', glass: '#030a05', 'glass-2': '#061309' },
  } as Record<Phosphor, Record<string, string>>,
  swatchNotes: {
    ph: 'TEXT, FILLS, LIT BARS',
    'ph-dim': 'SECONDARY TEXT (AA)',
    'ph-faint': 'RULES AND LEADERS ONLY',
    'ph-ink': 'TEXT ON FILLS',
    glass: 'TUBE GLASS',
    'glass-2': 'TUBE CENTRE GLOW',
  } as Record<string, string>,
  type: [
    { token: 'text-display', px: 56, sample: 'NO CARRIER' },
    { token: 'text-title', px: 34, sample: 'WHAT CHANGED' },
    { token: 'text-lead', px: 24, sample: 'ONE QUESTION. ONE CHART. NO SQL.' },
    { token: 'text-body', px: 20, sample: 'TYPE A QUESTION. GET A CHART BACK.' },
    { token: 'text-micro', px: 16, sample: 'RETROSTATS.AI / ANALYTICS TERMINAL' },
  ],
  spacing: [4, 8, 12, 16, 20, 24, 32, 40, 56],
  radii: [
    { token: 'radius-chip', px: 2 },
    { token: 'radius-tube-sm', px: 22 },
    { token: 'radius-tube', px: 48 },
  ],
  shadows: [
    { token: 'shadow-glow-sm', note: 'LIT BARS, TAGS' },
    { token: 'shadow-glow', note: 'BANNER, HOVERED FILLS, FOCUS' },
    { token: 'shadow-tube', note: 'THE CRT GLASS' },
  ],
  motion: [
    { token: 'animate-power-on', value: '520ms ease-crt', note: 'TUBE WARMS UP ONCE PER LOAD' },
    { token: 'animate-row-in', value: '260ms ease-crt', note: 'ROWS TYPE IN' },
    { token: 'animate-blink', value: '1.06s steps(1)', note: 'BLOCK CURSOR' },
    { token: 'animate-flicker', value: '5s steps(1)', note: 'GLASS FLICKER, MAX 4% DIP' },
    { token: 'animate-scan', value: '9s linear', note: 'BRIGHT BAND DRIFT' },
  ],
}
