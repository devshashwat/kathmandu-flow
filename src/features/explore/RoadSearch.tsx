import { useMemo, useState } from 'react'
import { Icon } from '../../components/Icon'
import { distance, roadClass } from '../../components/Labels'
import type { Road } from '../../data'

const roadOrder = [
  'trunk',
  'primary',
  'secondary',
  'tertiary',
  'residential',
  'unclassified',
  'service',
]
const roadRank = new Map(roadOrder.map((type, index) => [type, index]))

export function defaultRoad(roads: readonly Road[]) {
  return (
    roads.find((road) => road.id === 'osm-224839048-9684915039-313286659') ??
    roads.find((road) => /Kanti Path/i.test(road.name) && road.flowEdgeIds.length > 0) ??
    roads.find((road) => road.highway === 'primary' && road.flowEdgeIds.length > 0) ??
    roads[0]
  )
}

export function RoadSearch({
  roads,
  selectedId,
  closedIds,
  onSelect,
}: {
  roads: readonly Road[]
  selectedId: string | null
  closedIds: ReadonlySet<string>
  onSelect: (id: string) => void
}) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const results = useMemo(() => {
    const text = query.trim().toLocaleLowerCase()
    const groups = new Map<string, Road>()
    for (const road of roads) {
      if (!road.flowEdgeIds.length || (!text && /^Unnamed/i.test(road.name))) continue
      if (
        text &&
        !`${road.name} ${road.nameNe ?? ''} ${roadClass(road.highway)}`
          .toLocaleLowerCase()
          .includes(text)
      )
        continue
      const key = text ? road.id : `${road.name}|${road.nameNe ?? ''}`
      const known = groups.get(key)
      if (
        !known ||
        (known.id !== selectedId && road.lengthMeters > known.lengthMeters) ||
        road.id === selectedId
      )
        groups.set(key, road)
    }
    return [...groups.values()]
      .sort((a, b) => {
        if (!text && a.id === selectedId) return -1
        if (!text && b.id === selectedId) return 1
        const ranked = (roadRank.get(a.highway) ?? 99) - (roadRank.get(b.highway) ?? 99)
        return ranked || b.lengthMeters - a.lengthMeters || a.name.localeCompare(b.name)
      })
      .slice(0, text ? 100 : 3)
  }, [roads, query, selectedId])

  return (
    <div
      className="road-search"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          document.getElementById('road-search')?.focus()
          setOpen(false)
        }
      }}
    >
      <label className="sr-only" htmlFor="road-search">
        Road search
      </label>
      <div className="search-control">
        <Icon name="search" size={17} />
        <input
          id="road-search"
          type="search"
          value={query}
          placeholder="Search for a road"
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          autoComplete="off"
          onChange={(event) => {
            setQuery(event.currentTarget.value)
            setOpen(true)
          }}
        />
      </div>
      {open && (
        <div className="search-results">
          {results.length > 0 ? (
            <ul
              className="road-list"
              aria-label={query ? 'Matching road segments' : 'Suggested road segments'}
            >
              {results.map((road) => (
                <li key={road.id}>
                  <button
                    type="button"
                    aria-pressed={road.id === selectedId}
                    onClick={() => {
                      document.getElementById('road-search')?.focus({ preventScroll: true })
                      onSelect(road.id)
                      setQuery('')
                      setOpen(false)
                    }}
                  >
                    <Icon name={closedIds.has(road.id) ? 'block' : 'road'} size={16} />
                    <span>{road.name}</span>
                    {query.trim() && <small>{distance(road.lengthMeters)}</small>}
                    <Icon name="chevron" size={14} />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="quiet small">
              {query
                ? 'No matching roads. Try another name.'
                : 'Road suggestions appear after the network loads.'}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
