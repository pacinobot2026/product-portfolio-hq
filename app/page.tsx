'use client'

import { useState } from 'react'

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────

type Status = 'live' | 'draft' | 'in-progress' | 'client'
type CheckItem = { label: string; done: boolean }

interface Product {
  id: string
  name: string
  tagline: string
  price: string
  status: Status
  builtDate: string
  category: string
  links: { label: string; url: string }[]
  gc: {
    tag: string
    tagId: string | null
    workflow: string
    workflowId: string | null
    webhook: boolean
    manualStep: string | null
  } | null
  openItems: CheckItem[]
  revenue: string | null
  stripeProductId: string | null
}

const PRODUCTS: Product[] = [
  {
    id: 'get10clients',
    name: 'Get 10 Clients',
    tagline: '30-Day Local Business Challenge',
    price: '$297',
    status: 'live',
    builtDate: '2026-05-10',
    category: 'Course + Coaching',
    links: [
      { label: '🌐 Sales Page', url: 'https://get10clients.com' },
      { label: '💳 Checkout', url: 'https://buy.stripe.com/6oUaEWgWQ4xS6Um6dn1oI0F' },
      { label: '🎓 Member Area', url: 'https://get10clients.com/members' },
      { label: '🙏 Thank You', url: 'https://get10clients.com/thank-you' },
      { label: '📋 Swipe File', url: 'https://get10clients.com/bonuses/swipe-file' },
      { label: '📊 Prospect Tracker', url: 'https://get10clients.com/bonuses/prospect-tracker' },
      { label: '📄 Proposal Builder', url: 'https://get10clients.com/bonuses/proposal-template' },
      { label: '🎯 Niche Selector', url: 'https://get10clients.com/bonuses/niche-selector' },
    ],
    gc: {
      tag: 'Buyer-Get10Clients',
      tagId: '6a01361d7a98f2fec573491a',
      workflow: 'Get 10 Clients - Buyer Delivery',
      workflowId: '6a0136a67a98f2fec57358aa',
      webhook: true,
      manualStep: 'Open GC → Workflow → "Get 10 Clients - Buyer Delivery" → Campaign Trigger → select Buyer-Get10Clients → Activate'
    },
    openItems: [
      { label: 'Activate GC workflow Campaign Trigger (manual step in GC dashboard)', done: false },
      { label: 'Add Facebook Pixel ID to sales page', done: false },
      { label: 'Record custom welcome video → provide Vimeo ID for modules', done: false },
      { label: 'Set up real module video Vimeo IDs (6 modules)', done: false },
      { label: 'Add domain-specific email for buyer onboarding (currently mg.chadnicely.com)', done: true },
      { label: 'GC buyer tag created', done: true },
      { label: 'GC workflow + 7-email onboarding sequence created', done: true },
      { label: 'Stripe webhook registered + Vercel env vars set', done: true },
      { label: 'get10clients.com domain connected to Vercel', done: true },
    ],
    revenue: null,
    stripeProductId: 'prod_UUhojZnVpygonq',
  },
  {
    id: 'first1000',
    name: 'First 1,000',
    tagline: 'The Email List Building Blueprint',
    price: '$47',
    status: 'live',
    builtDate: '2026-05-10',
    category: 'Course',
    links: [
      { label: '🌐 Sales Page', url: 'https://first1000-v3.vercel.app' },
      { label: '💳 Checkout', url: 'https://buy.stripe.com/6oU00i8qkd4oguWcBL1oI0D' },
      { label: '🎓 Course Sprout', url: 'https://app.coursesprout.com' },
    ],
    gc: null,
    openItems: [
      { label: 'VSL video MIME type issue on live page (vercel.json fix applied, confirm working)', done: false },
      { label: 'Create GC buyer tag + workflow for email automation', done: false },
      { label: 'Record actual module videos (8 lessons created in Course Sprout)', done: false },
      { label: 'Add Facebook Pixel ID', done: false },
      { label: 'Sales page built + deployed', done: true },
      { label: 'VSL generated (ElevenLabs voice ID ujXUc13UPLKEVFX0am62)', done: true },
      { label: 'Stripe product + payment link created', done: true },
      { label: 'Course Sprout: 8 lessons + 8 goal blocks created', done: true },
      { label: 'Product deliverables ZIP created', done: true },
    ],
    revenue: null,
    stripeProductId: 'prod_UUbZxtagh4PeLE',
  },
  {
    id: 'fb-ad-blueprint',
    name: '$500 Facebook Ad Blueprint',
    tagline: 'Run Profitable Ads Without the Guesswork',
    price: '$27',
    status: 'live',
    builtDate: '2026-05-10',
    category: 'Guide + Training',
    links: [
      { label: '🌐 Sales Page', url: 'https://fb-ad-blueprint.vercel.app' },
      { label: '💳 Checkout', url: 'https://buy.stripe.com/28E4gybCw5BWbaCfNX1oI0E' },
      { label: '🎓 Member Area', url: 'https://fb-ad-blueprint.vercel.app/bonus-kit' },
      { label: '🙏 Thank You', url: 'https://fb-ad-blueprint.vercel.app/thank-you' },
    ],
    gc: null,
    openItems: [
      { label: 'Add Facebook Pixel ID to sales page (waiting on Chad)', done: false },
      { label: 'Set up GC tag + import contacts for email sequence', done: false },
      { label: 'Record custom welcome video → update Vimeo ID', done: false },
      { label: 'Real module Vimeo IDs for 6 modules (currently placeholder)', done: false },
      { label: 'Canva ad templates on member area ("Coming Soon")', done: false },
      { label: 'Sales page + member area + thank you deployed', done: true },
      { label: 'Stage 5 marketing assets created + zipped + sent to Chad', done: true },
      { label: 'Stage 6 launch criteria + organic post schedule delivered', done: true },
    ],
    revenue: null,
    stripeProductId: null,
  },
  {
    id: 'openclaw-playbook',
    name: 'OpenClaw Automation Playbook',
    tagline: '30-Day System to Automate Your Business',
    price: '$497',
    status: 'live',
    builtDate: '2026-04-15',
    category: 'Course + Playbook',
    links: [
      { label: '🌐 Sales Page', url: 'https://openclaw-playbook-sales-pacino-bots-projects.vercel.app' },
      { label: '💳 Core Playbook', url: 'https://openclaw-playbook-sales-pacino-bots-projects.vercel.app' },
      { label: '📋 Stripe Links', url: 'STRIPE-LINKS.md' },
    ],
    gc: null,
    openItems: [
      { label: 'Stripe checkouts auto-regenerating every 12 hours ✅', done: true },
      { label: 'Connect custom domain', done: false },
      { label: 'Add Facebook Pixel', done: false },
      { label: 'GC buyer automation (tag + workflow)', done: false },
    ],
    revenue: null,
    stripeProductId: 'prod (OpenClaw)',
  },
  {
    id: 'mintbird-platinum',
    name: 'MintBird Platinum',
    tagline: 'The Complete Funnel Builder Suite',
    price: '$997',
    status: 'in-progress',
    builtDate: '2026-05-10',
    category: 'SaaS / Software',
    links: [
      { label: '🤝 JV Partner Page', url: 'https://mintbird-jv-page.vercel.app' },
      { label: '🌐 Sales Page', url: 'https://mintbird-platinum.vercel.app' },
    ],
    gc: null,
    openItems: [
      { label: 'Send JV page to 5-10 affiliate partners', done: false },
      { label: 'Connect to real JVZoo/checkout (currently demo)', done: false },
      { label: 'Create real MintBird affiliate link', done: false },
      { label: 'JV Partner Page built and deployed', done: true },
      { label: '5 email swipes + 3 FB ads written', done: true },
    ],
    revenue: null,
    stripeProductId: null,
  },
  {
    id: 'printables-empire',
    name: 'Printables Empire',
    tagline: 'Digital Printables Business System',
    price: '$27–$97',
    status: 'draft',
    builtDate: '2026-03-29',
    category: 'Digital Products',
    links: [
      { label: '🌐 Sales Page', url: 'https://printables-empire-sales-page.vercel.app' },
      { label: '🎓 Delivery System', url: 'printables-delivery-system/' },
      { label: '📊 Launch Dashboard', url: 'printables-launch-dashboard/' },
    ],
    gc: null,
    openItems: [
      { label: '⚡ LAUNCH ON ETSY — everything is ready, 45 min task', done: false },
      { label: 'Deploy delivery system to Vercel', done: false },
      { label: '21 PDF templates created', done: true },
      { label: 'Sales page built', done: true },
      { label: '7-email launch sequence written', done: true },
      { label: '5 PDF guides written', done: true },
      { label: 'Launch dashboard built', done: true },
    ],
    revenue: null,
    stripeProductId: null,
  },
  {
    id: 'super-chill-vegas',
    name: 'Super Chill Vegas',
    tagline: 'Food Truck & Catering — Client Site',
    price: 'N/A',
    status: 'client',
    builtDate: '2026-05-10',
    category: 'Client Website',
    links: [
      { label: '🌐 Website', url: 'https://super-chill-vegas.vercel.app' },
      { label: '📬 Contact Form', url: 'https://super-chill-vegas.vercel.app/contact' },
    ],
    gc: null,
    openItems: [
      { label: 'Activate Formspree endpoint (go to formspree.io → create account → swap endpoint in contact/page.tsx)', done: false },
      { label: 'Contact form built with 3 inquiry types', done: true },
      { label: 'Catering/Food Truck mode with event date + guest count', done: true },
    ],
    revenue: null,
    stripeProductId: null,
  },
]

// ─────────────────────────────────────────────
// COMPONENTS
// ─────────────────────────────────────────────

function StatusBadge({ status }: { status: Status }) {
  const config = {
    live: { label: '🟢 LIVE', bg: 'bg-emerald-900/50', text: 'text-emerald-400', border: 'border-emerald-700' },
    draft: { label: '🟡 READY TO LAUNCH', bg: 'bg-yellow-900/50', text: 'text-yellow-400', border: 'border-yellow-700' },
    'in-progress': { label: '🔵 IN PROGRESS', bg: 'bg-blue-900/50', text: 'text-blue-400', border: 'border-blue-700' },
    client: { label: '🟣 CLIENT', bg: 'bg-purple-900/50', text: 'text-purple-400', border: 'border-purple-700' },
  }
  const c = config[status]
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${c.bg} ${c.text} ${c.border}`}>
      {c.label}
    </span>
  )
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false)
  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }
  return (
    <button
      onClick={handleCopy}
      className="copy-btn ml-2 px-2 py-0.5 text-xs rounded bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white transition-colors"
    >
      {copied ? '✅' : '📋'}
    </button>
  )
}

function LinkRow({ link }: { link: { label: string; url: string } }) {
  const isExternal = link.url.startsWith('http')
  return (
    <div className="flex items-center gap-2 py-1.5 border-b border-gray-800/50 last:border-0">
      <span className="text-xs text-gray-400 w-32 shrink-0">{link.label}</span>
      {isExternal ? (
        <a
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-indigo-400 hover:text-indigo-300 truncate flex-1 transition-colors"
        >
          {link.url}
        </a>
      ) : (
        <span className="text-xs text-gray-500 flex-1 italic">{link.url}</span>
      )}
      {isExternal && <CopyButton text={link.url} label={link.label} />}
    </div>
  )
}

function GCStatus({ gc }: { gc: NonNullable<Product['gc']> }) {
  return (
    <div className="mt-3 p-3 bg-indigo-950/30 rounded-lg border border-indigo-900/50">
      <p className="text-xs font-semibold text-indigo-400 mb-2">⚡ GC Automation</p>
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div>
          <span className="text-gray-500">Tag:</span>{' '}
          <span className="text-gray-300">{gc.tag}</span>
          {gc.tagId && <CopyButton text={gc.tagId} label="Tag ID" />}
        </div>
        <div>
          <span className="text-gray-500">Webhook:</span>{' '}
          <span className={gc.webhook ? 'text-emerald-400' : 'text-red-400'}>
            {gc.webhook ? '✅ Set' : '❌ Missing'}
          </span>
        </div>
        <div className="col-span-2">
          <span className="text-gray-500">Workflow:</span>{' '}
          <span className="text-gray-300">{gc.workflow}</span>
          {gc.workflowId && <CopyButton text={gc.workflowId} label="Workflow ID" />}
        </div>
        {gc.manualStep && (
          <div className="col-span-2 mt-1 p-2 bg-yellow-950/40 rounded border border-yellow-900/50">
            <p className="text-yellow-400 font-semibold">⚠️ Manual Step Required:</p>
            <p className="text-yellow-200 mt-0.5">{gc.manualStep}</p>
          </div>
        )}
      </div>
    </div>
  )
}

function OpenItems({ items }: { items: CheckItem[] }) {
  const open = items.filter(i => !i.done)
  const done = items.filter(i => i.done)
  return (
    <div className="mt-3">
      <p className="text-xs font-semibold text-gray-400 mb-2">
        Open Items ({open.length} remaining)
      </p>
      <div className="space-y-1">
        {open.map((item, i) => (
          <div key={i} className="flex items-start gap-2 text-xs">
            <span className="text-red-400 mt-0.5 shrink-0">○</span>
            <span className="text-gray-300">{item.label}</span>
          </div>
        ))}
        {done.map((item, i) => (
          <div key={i} className="flex items-start gap-2 text-xs">
            <span className="text-emerald-500 mt-0.5 shrink-0">✓</span>
            <span className="text-gray-600 line-through">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ProductCard({ product, expanded, onToggle }: {
  product: Product
  expanded: boolean
  onToggle: () => void
}) {
  const openCount = product.openItems.filter(i => !i.done).length
  const doneCount = product.openItems.filter(i => i.done).length
  const totalCount = product.openItems.length
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0

  return (
    <div className={`rounded-xl border transition-all duration-200 ${
      product.status === 'live' ? 'border-emerald-900/60 bg-gray-900/80' :
      product.status === 'draft' ? 'border-yellow-900/60 bg-gray-900/80' :
      product.status === 'in-progress' ? 'border-blue-900/60 bg-gray-900/80' :
      'border-purple-900/60 bg-gray-900/80'
    }`}>
      {/* Header */}
      <div
        className="p-4 cursor-pointer select-none"
        onClick={onToggle}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-base font-bold text-white">{product.name}</h3>
              <StatusBadge status={product.status} />
            </div>
            <p className="text-sm text-gray-400 mt-0.5">{product.tagline}</p>
            <div className="flex items-center gap-3 mt-1.5 flex-wrap">
              <span className="text-xs text-gray-500">📂 {product.category}</span>
              <span className="text-xs font-bold text-emerald-400">{product.price}</span>
              <span className="text-xs text-gray-500">Built {product.builtDate}</span>
              {openCount > 0 && (
                <span className="text-xs text-yellow-400">⚠️ {openCount} open</span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            {/* Progress ring */}
            <div className="text-center">
              <div className={`text-lg font-bold ${pct === 100 ? 'text-emerald-400' : pct >= 50 ? 'text-yellow-400' : 'text-red-400'}`}>
                {pct}%
              </div>
              <div className="text-xs text-gray-500">done</div>
            </div>
            <span className="text-gray-500 text-lg">{expanded ? '▲' : '▼'}</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-3 h-1.5 bg-gray-800 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${pct === 100 ? 'bg-emerald-500' : pct >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Expanded content */}
      {expanded && (
        <div className="px-4 pb-4 border-t border-gray-800/60 pt-4">
          {/* Links */}
          <p className="text-xs font-semibold text-gray-400 mb-2">🔗 Links</p>
          <div className="bg-gray-950/50 rounded-lg p-2 mb-3">
            {product.links.map((link, i) => (
              <LinkRow key={i} link={link} />
            ))}
          </div>

          {/* GC Automation */}
          {product.gc && <GCStatus gc={product.gc} />}

          {/* Open Items */}
          <OpenItems items={product.openItems} />

          {/* Stripe ID */}
          {product.stripeProductId && (
            <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
              <span>Stripe:</span>
              <code className="text-gray-400">{product.stripeProductId}</code>
              <CopyButton text={product.stripeProductId} label="Stripe ID" />
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────

export default function Home() {
  const [expandedId, setExpandedId] = useState<string | null>('get10clients')
  const [filter, setFilter] = useState<'all' | Status>('all')

  const filtered = PRODUCTS.filter(p => filter === 'all' || p.status === filter)

  const liveCount = PRODUCTS.filter(p => p.status === 'live').length
  const draftCount = PRODUCTS.filter(p => p.status === 'draft').length
  const inProgressCount = PRODUCTS.filter(p => p.status === 'in-progress').length
  const totalOpenItems = PRODUCTS.reduce((acc, p) => acc + p.openItems.filter(i => !i.done).length, 0)
  const allDoneItems = PRODUCTS.reduce((acc, p) => acc + p.openItems.filter(i => i.done).length, 0)
  const allItems = PRODUCTS.reduce((acc, p) => acc + p.openItems.length, 0)
  const overallPct = allItems > 0 ? Math.round((allDoneItems / allItems) * 100) : 0

  return (
    <div className="min-h-screen bg-[#0a0f1e] p-4 md:p-8">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-indigo-600 flex items-center justify-center text-xl">🚀</div>
            <div>
              <h1 className="text-2xl font-bold text-white">Product Portfolio HQ</h1>
              <p className="text-sm text-gray-400">Chad Nicely — All products, links, and automation in one place</p>
            </div>
          </div>
          <p className="text-xs text-gray-600 mt-1">Last updated: May 11, 2026 at 1:00 AM CDT by Pacino 🎬</p>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-gray-900 rounded-lg p-3 border border-gray-800">
            <div className="text-2xl font-bold text-emerald-400">{liveCount}</div>
            <div className="text-xs text-gray-400">Live Products</div>
          </div>
          <div className="bg-gray-900 rounded-lg p-3 border border-gray-800">
            <div className="text-2xl font-bold text-yellow-400">{draftCount}</div>
            <div className="text-xs text-gray-400">Ready to Launch</div>
          </div>
          <div className="bg-gray-900 rounded-lg p-3 border border-gray-800">
            <div className="text-2xl font-bold text-red-400">{totalOpenItems}</div>
            <div className="text-xs text-gray-400">Open Action Items</div>
          </div>
          <div className="bg-gray-900 rounded-lg p-3 border border-gray-800">
            <div className="text-2xl font-bold text-indigo-400">{overallPct}%</div>
            <div className="text-xs text-gray-400">Portfolio Complete</div>
          </div>
        </div>

        {/* Priority Action Items */}
        <div className="mb-6 p-4 bg-red-950/20 rounded-xl border border-red-900/40">
          <h2 className="text-sm font-bold text-red-400 mb-3">🔥 Priority Actions (Do These First)</h2>
          <div className="space-y-2">
            <div className="flex items-start gap-2 text-sm">
              <span className="text-red-400 shrink-0">1.</span>
              <div>
                <span className="text-white font-semibold">Get 10 Clients → Activate GC Campaign Trigger</span>
                <p className="text-xs text-gray-400 mt-0.5">GC → Workflow → "Get 10 Clients - Buyer Delivery" → Campaign Trigger → Buyer-Get10Clients → Activate. Buyers won't get emails until this is done.</p>
              </div>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <span className="text-yellow-400 shrink-0">2.</span>
              <div>
                <span className="text-white font-semibold">Printables Empire → Launch on Etsy (45 min)</span>
                <p className="text-xs text-gray-400 mt-0.5">Everything is built and ready. All listing copy in printables-empire-etsy-listings/ETSY-LISTINGS.md. First revenue possible today.</p>
              </div>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <span className="text-yellow-400 shrink-0">3.</span>
              <div>
                <span className="text-white font-semibold">MintBird Platinum → Share JV page with affiliates</span>
                <p className="text-xs text-gray-400 mt-0.5">mintbird-jv-page.vercel.app is ready. Email/DM it to 5-10 affiliate partners. Zero effort required.</p>
              </div>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <span className="text-blue-400 shrink-0">4.</span>
              <div>
                <span className="text-white font-semibold">Super Chill Vegas → Activate Formspree contact form</span>
                <p className="text-xs text-gray-400 mt-0.5">Free account at formspree.io, create form, swap endpoint. 5 minutes.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-4 flex-wrap">
          {(['all', 'live', 'draft', 'in-progress', 'client'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                filter === f
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
              }`}
            >
              {f === 'all' ? `All (${PRODUCTS.length})` :
               f === 'live' ? `🟢 Live (${liveCount})` :
               f === 'draft' ? `🟡 Ready (${draftCount})` :
               f === 'in-progress' ? `🔵 In Progress (${inProgressCount})` :
               `🟣 Client (${PRODUCTS.filter(p=>p.status==='client').length})`}
            </button>
          ))}
        </div>

        {/* Product cards */}
        <div className="space-y-3">
          {filtered.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              expanded={expandedId === product.id}
              onToggle={() => setExpandedId(expandedId === product.id ? null : product.id)}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-xs text-gray-600">
          Built overnight by Pacino 🎬 • May 11, 2026 • Update this file: product-portfolio-hq/app/page.tsx
        </div>
      </div>
    </div>
  )
}
