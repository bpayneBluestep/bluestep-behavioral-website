import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CaretDown, CaretLeft, Sparkle, Wrench, TrendUp } from '@phosphor-icons/react'
import { Container, asset, useTitle } from '../ui'
import { useNoIndex } from './slate/guide'
import { NStep, NSteps } from './help/kit'

// What's new (/help/updates). Every production change BlueStep ships through its
// sync process, in client-facing words. The entries are NOT in this bundle: the page
// reads them live from /b/releaseNotes (Cobalt's Release Log, public fields only), so a
// new update or a hidden one shows up without a site deploy. Screenshots are the one
// part that ships with the site, under public/images/updates/<key>/.

type UpdateType = 'feature' | 'improvement' | 'fix'
type Update = {
  key: string
  date: string
  type: UpdateType
  modules: string[]
  title: string
  summary: string
  steps: string[]
  images: { src: string; w: number; h: number; alt: string }[]
  guide: string
}

// Show this many at first and per "Load more". The feed is one small JSON file, so
// the cost being saved is rendering (and the screenshots, which load only when an
// update is opened), not the download.
const PAGE = 20
// A summary longer than this is clamped until the update is opened.
const LONG_SUMMARY = 240

const TYPE_LABEL: Record<UpdateType, string> = { feature: 'New feature', improvement: 'Improvement', fix: 'Fix' }
const TYPE_FILTER: { id: 'all' | UpdateType; label: string }[] = [
  { id: 'all', label: 'Everything' },
  { id: 'feature', label: 'New features' },
  { id: 'improvement', label: 'Improvements' },
  { id: 'fix', label: 'Fixes' },
]

function parseDate(d: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d)
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null
}
const fmtDay = (d: string) => parseDate(d)?.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) ?? ''
const fmtMonth = (d: string) => parseDate(d)?.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) ?? 'Earlier'

function TypeBadge({ type }: { type: UpdateType }) {
  const Icon = type === 'feature' ? Sparkle : type === 'fix' ? Wrench : TrendUp
  const tone =
    type === 'feature'
      ? 'bg-accent-soft text-accent'
      : type === 'fix'
        ? 'bg-raised text-muted border border-line'
        : 'bg-raised text-ink border border-line'
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[12px] font-medium ${tone}`}>
      <Icon size={13} weight="bold" />
      {TYPE_LABEL[type]}
    </span>
  )
}

function UpdateCard({ u, defaultOpen = false }: { u: Update; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  const hasDetails = u.steps.length > 0 || u.images.length > 0 || !!u.guide
  const longSummary = u.summary.length > LONG_SUMMARY
  const canOpen = hasDetails || longSummary
  const panelId = `${u.key}-details`
  return (
    <article id={u.key} className="card scroll-mt-24 p-6 md:p-8">
      <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
        <TypeBadge type={u.type} />
        {u.modules.map((m) => (
          <span key={m} className="rounded-full border border-line px-2.5 py-0.5 text-[12px] text-muted">
            {m}
          </span>
        ))}
        <span className="ml-auto text-[13px] text-faint">{fmtDay(u.date)}</span>
      </div>
      <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink md:text-2xl">{u.title}</h3>
      {u.summary && (
        <p className={`prose-body mt-3 max-w-[68ch] whitespace-pre-line ${!open && longSummary ? 'line-clamp-3' : ''}`}>
          {u.summary}
        </p>
      )}

      {open && hasDetails && (
        <div id={panelId}>
          {u.steps.length > 0 && (
            <div className="mt-5">
              <p className="text-sm font-semibold text-ink">How to use it</p>
              <NSteps>
                {u.steps.map((s, i) => (
                  <NStep key={i} n={i + 1}>
                    <span className="text-muted">{s}</span>
                  </NStep>
                ))}
              </NSteps>
            </div>
          )}

          {u.images.map((im) => (
            <figure key={im.src} className="my-5">
              <a
                href={asset(im.src)}
                target="_blank"
                rel="noreferrer"
                className="block max-w-full overflow-hidden rounded-xl border border-line bg-white shadow-[0_6px_22px_rgba(15,40,70,0.10)]"
              >
                <img
                  src={asset(im.src)}
                  alt={im.alt}
                  width={im.w || undefined}
                  height={im.h || undefined}
                  loading="lazy"
                  className="block h-auto max-w-full"
                />
              </a>
              {im.alt && <figcaption className="mt-2 max-w-[70ch] text-sm text-muted">{im.alt}</figcaption>}
            </figure>
          ))}

          {u.guide && (
            <Link to={u.guide} className="group mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
              Read the full guide
              <ArrowRight size={14} weight="bold" className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>
      )}

      {canOpen && (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={hasDetails ? panelId : undefined}
          className="mt-4 flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
        >
          {open ? 'Show less' : u.steps.length ? 'Read more and how to use it' : 'Read more'}
          <CaretDown size={14} weight="bold" className={`transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      )}
    </article>
  )
}

export default function UpdatesGuide() {
  useTitle("What's new")
  useNoIndex()
  const [updates, setUpdates] = useState<Update[] | null>(null)
  const [failed, setFailed] = useState(false)
  const [type, setType] = useState<'all' | UpdateType>('all')
  const [module, setModule] = useState('')
  const [visible, setVisible] = useState(PAGE)
  // An update named in the link (#key) opens expanded, even if it sits past the first page.
  const [linked] = useState(() => (/^#[\w.~-]+$/.test(location.hash) ? location.hash.slice(1) : ''))

  useEffect(() => {
    let live = true
    fetch('/b/releaseNotes', { headers: { Accept: 'application/json' } })
      .then((r) => r.json())
      .then((j) => {
        if (!live) return
        if (j && j.ok && Array.isArray(j.data?.entries)) setUpdates(j.data.entries as Update[])
        else setFailed(true)
      })
      .catch(() => live && setFailed(true))
    return () => {
      live = false
    }
  }, [])

  // Land on the update named in the link once the list has rendered.
  useEffect(() => {
    if (!updates || !linked) return
    const i = updates.findIndex((u) => u.key === linked)
    if (i >= PAGE) setVisible(Math.ceil((i + 1) / PAGE) * PAGE)
    setTimeout(() => document.getElementById(linked)?.scrollIntoView(), 80)
  }, [updates, linked])

  // A new filter starts again from the first page.
  useEffect(() => setVisible(PAGE), [type, module])

  const modules = useMemo(
    () => Array.from(new Set((updates ?? []).flatMap((u) => u.modules))).sort((a, b) => a.localeCompare(b)),
    [updates],
  )
  const shown = useMemo(
    () => (updates ?? []).filter((u) => (type === 'all' || u.type === type) && (!module || u.modules.includes(module))),
    [updates, type, module],
  )
  const byMonth = useMemo(() => {
    const groups: { month: string; items: Update[] }[] = []
    for (const u of shown.slice(0, visible)) {
      const m = fmtMonth(u.date)
      const last = groups[groups.length - 1]
      if (last && last.month === m) last.items.push(u)
      else groups.push({ month: m, items: [u] })
    }
    return groups
  }, [shown, visible])

  return (
    <>
      <section className="border-b border-line">
        <Container className="pb-14 pt-14 md:pb-20 md:pt-20">
          <div className="rise max-w-3xl">
            <Link to="/help" className="mb-6 inline-flex items-center gap-1 text-sm text-muted transition hover:text-ink">
              <CaretLeft size={14} weight="bold" />
              Help center
            </Link>
            <p className="kicker mb-5">What's new</p>
            <h1 className="text-4xl font-semibold leading-[1.05] tracking-tightest md:text-6xl">Updates to BlueStep</h1>
            <p className="prose-body mt-6 max-w-[60ch]">
              Every change we roll out, from new features to small fixes, with what it means for you and how to use it.
              Newest first.
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-12 md:py-16">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter updates">
          {TYPE_FILTER.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setType(t.id)}
              aria-pressed={type === t.id}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                type === t.id ? 'border border-ink bg-ink text-bg' : 'border border-line text-muted hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          ))}
          {modules.length > 1 && (
            <select
              value={module}
              onChange={(e) => setModule(e.target.value)}
              aria-label="Filter by area"
              className="ml-auto rounded-full border border-line bg-surface px-4 py-1.5 text-sm text-ink"
            >
              <option value="">All areas</option>
              {modules.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="mt-10 max-w-4xl">
          {failed ? (
            <p className="text-muted">We couldn't load the updates right now. Please try again in a few minutes.</p>
          ) : updates === null ? (
            <div className="grid gap-4" aria-busy="true">
              {[0, 1, 2].map((i) => (
                <div key={i} className="card h-40 animate-pulse bg-raised" />
              ))}
            </div>
          ) : shown.length === 0 ? (
            <p className="text-muted">{updates.length ? 'No updates match that filter.' : 'No updates yet. Check back soon.'}</p>
          ) : (
            byMonth.map((g) => (
              <section key={g.month} className="mb-12">
                <h2 className="kicker mb-5">{g.month}</h2>
                <div className="grid gap-5">
                  {g.items.map((u) => (
                    <UpdateCard key={u.key} u={u} defaultOpen={u.key === linked} />
                  ))}
                </div>
              </section>
            ))
          )}
          {!failed && shown.length > visible && (
            <div className="flex flex-col items-center gap-2 pb-4">
              <button
                type="button"
                onClick={() => setVisible((v) => v + PAGE)}
                className="rounded-full border border-line bg-surface px-6 py-2.5 text-sm font-medium text-ink transition hover:border-accent/50"
              >
                Load {Math.min(PAGE, shown.length - visible)} more
              </button>
              <p className="text-[13px] text-faint">
                Showing {visible} of {shown.length}
              </p>
            </div>
          )}
        </div>

        <p className="mt-6 max-w-[60ch] text-sm text-muted">
          Questions about an update? Ask your BlueStep administrator, or reach out to your BlueStep contact.
        </p>
      </Container>
    </>
  )
}
