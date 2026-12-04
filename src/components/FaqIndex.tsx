'use client'

import { ArrowDown, LayoutGrid, Search, X } from 'lucide-react'
import { type FormEvent, useEffect, useRef, useState } from 'react'

import { foldChar, toSearchText } from '@/utilities/searchText'

import { faqGroupIcon } from './practiceAreaIcons'

type Group = { id: string; title: string; icon: string; count: number }
type Labels = {
  title: string
  lead: string
  topics: string
  search: string
  searchPlaceholder: string
  clearSearch: string
  resultsTemplate: string
  showResults: string
  currentTopic: string
  allTopics: string
}

/** The text split around the parts that match the (already folded) query, matches as <mark>; null if none. */
function splitMatches(text: string, query: string): (string | HTMLElement)[] | null {
  // fold character by character, remembering where each folded character came from
  let folded = ''
  const origin: number[] = []
  let i = 0
  for (const char of text) {
    const f = /\s/.test(char) ? ' ' : foldChar(char)
    for (let k = 0; k < f.length; k++) origin.push(i)
    folded += f
    i += char.length
  }
  origin.push(text.length)

  let from = folded.indexOf(query)
  if (from === -1) return null
  const parts: (string | HTMLElement)[] = []
  let cursor = 0
  for (; from !== -1; from = folded.indexOf(query, from + query.length)) {
    const start = origin[from]
    const end = origin[from + query.length]
    if (start > cursor) parts.push(text.slice(cursor, start))
    const mark = document.createElement('mark')
    mark.textContent = text.slice(start, end)
    parts.push(mark)
    cursor = end
  }
  parts.push(text.slice(cursor))
  return parts
}

const originals = new WeakMap<HTMLElement, string>()

/** Restores the element's own markup, then wraps every match of the query in its text in <mark>. */
function highlight(el: HTMLElement, query: string) {
  const original = originals.get(el)
  if (original !== undefined) {
    el.innerHTML = original
    originals.delete(el)
  }
  if (!query) return
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
  const nodes: Text[] = []
  while (walker.nextNode()) nodes.push(walker.currentNode as Text)
  const html = el.innerHTML
  let marked = false
  for (const node of nodes) {
    const parts = splitMatches(node.data, query)
    if (!parts) continue
    node.replaceWith(...parts)
    marked = true
  }
  if (marked) originals.set(el, html)
}

/**
 * FAQ page finder: a search box and one chip per topic, plus a slim bar that stays under the
 * header while reading and shows the current topic. Filters the questions the page renders
 * (data-faq-group / data-faq-item / data-faq-empty) in place.
 */
export function FaqIndex({ groups, total, labels }: { groups: Group[]; total: number; labels: Labels }) {
  const [query, setQuery] = useState('')
  const [counts, setCounts] = useState<Record<string, number>>({})
  const [found, setFound] = useState(total)
  const [active, setActive] = useState<string | undefined>(groups[0]?.id)
  const [barVisible, setBarVisible] = useState(false)
  const progress = useRef<HTMLSpanElement>(null)
  const q = toSearchText(query)

  // filter questions and groups, highlight matches, open the answers when only a few remain
  useEffect(() => {
    const next: Record<string, number> = {}
    const matches: HTMLDetailsElement[] = []
    for (const group of document.querySelectorAll<HTMLElement>('[data-faq-group]')) {
      let visible = 0
      for (const item of group.querySelectorAll<HTMLDetailsElement>('[data-faq-item]')) {
        const match = !q || (item.dataset.text ?? '').includes(q)
        item.hidden = !match
        if (item.dataset.autoOpened) {
          item.open = false
          delete item.dataset.autoOpened
        }
        for (const text of item.querySelectorAll<HTMLElement>('summary > span:first-child, .faq__answer')) {
          highlight(text, match ? q : '')
        }
        if (match) {
          visible++
          matches.push(item)
        }
      }
      group.hidden = visible === 0
      next[group.id] = visible
    }
    if (q && matches.length <= 3) {
      for (const item of matches) {
        if (item.open) continue
        item.open = true
        item.dataset.autoOpened = 'true'
      }
    }
    const empty = document.querySelector<HTMLElement>('[data-faq-empty]')
    if (empty) empty.hidden = matches.length > 0
    setCounts(next)
    setFound(matches.length)
  }, [q])

  // bar visibility, reading progress and the topic currently under the bar
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const finder = document.querySelector('.faq-finder')
      const chapters = document.querySelector('.faq-chapters')
      if (!finder || !chapters) return
      const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72
      const line = header + 140
      const box = chapters.getBoundingClientRect()
      setBarVisible(finder.getBoundingClientRect().bottom < header && box.bottom > line)
      if (progress.current) {
        const ratio = Math.min(1, Math.max(0, (line - box.top) / box.height))
        progress.current.style.transform = `scaleX(${ratio})`
      }
      let current: string | undefined
      for (const group of document.querySelectorAll<HTMLElement>('[data-faq-group]:not([hidden])')) {
        if (group.getBoundingClientRect().top <= line) current = group.id
        else break
      }
      setActive(current ?? document.querySelector<HTMLElement>('[data-faq-group]:not([hidden])')?.id)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [q])

  const goToResults = (event?: FormEvent) => {
    event?.preventDefault()
    document
      .querySelector('[data-faq-group]:not([hidden]), [data-faq-empty]:not([hidden])')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const current = groups.find((group) => group.id === active) ?? groups[0]
  const CurrentIcon = faqGroupIcon(current?.icon ?? 'general')

  return (
    <>
      <div className="faq-finder" id="faq-index">
        <h2 className="faq-finder__title">{labels.title}</h2>
        <p className="faq-finder__lead">{labels.lead}</p>
        <form className="faq-search" role="search" onSubmit={goToResults}>
          <Search className="faq-search__icon" size={19} strokeWidth={1.6} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.searchPlaceholder}
            aria-label={labels.search}
            enterKeyHint="search"
          />
          {query && (
            <button type="button" className="faq-search__clear" onClick={() => setQuery('')} aria-label={labels.clearSearch}>
              <X size={15} aria-hidden="true" />
            </button>
          )}
        </form>
        {q && (
          <p className="faq-search__status" aria-live="polite">
            <span>{labels.resultsTemplate.replace('{q}', query.trim()).replace('{n}', String(found))}</span>
            {found > 0 && (
              <button type="button" onClick={() => goToResults()}>
                {labels.showResults} <ArrowDown size={13} aria-hidden="true" />
              </button>
            )}
          </p>
        )}

        <nav className="faq-topics" aria-label={labels.topics}>
          <span className="faq-topics__label">{labels.topics}</span>
          <ul className="faq-chips">
            {groups.map((group) => {
              const Icon = faqGroupIcon(group.icon)
              const empty = (counts[group.id] ?? group.count) === 0
              return (
                <li key={group.id}>
                  <a
                    href={`#${group.id}`}
                    className="faq-chip"
                    aria-disabled={empty || undefined}
                    tabIndex={empty ? -1 : undefined}
                  >
                    <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
                    {group.title}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>

      <div className="faq-bar" data-visible={barVisible} inert={!barVisible}>
        <div className="container faq-bar__inner">
          <span className="faq-bar__icon" aria-hidden="true">
            <CurrentIcon size={15} strokeWidth={1.5} />
          </span>
          <span className="faq-bar__label">{labels.currentTopic}</span>
          <span className="faq-bar__title" key={current?.id}>
            {current?.title}
          </span>
          {q && (
            <button type="button" className="faq-bar__query" onClick={() => setQuery('')} aria-label={labels.clearSearch}>
              “{query.trim()}” <X size={12} aria-hidden="true" />
            </button>
          )}
          <a href="#faq-index" className="faq-bar__all">
            <LayoutGrid size={15} strokeWidth={1.5} aria-hidden="true" />
            <span>{labels.allTopics}</span>
          </a>
        </div>
        <span ref={progress} className="faq-bar__progress" aria-hidden="true" />
      </div>
    </>
  )
}
