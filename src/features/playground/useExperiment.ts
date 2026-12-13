import { useEffect, useMemo, useRef, useState } from 'react'
import type { AssignmentResult } from '../../core/types'
import { loadNetworkBundle, type Road } from '../../data'
import {
  MAX_CLOSURES,
  parseScenario,
  readScenarioFile,
  serializeScenario,
} from '../../state/scenario'
import { createAssignmentClient } from '../../workers/assignment-client'

type Bundle = Awaited<ReturnType<typeof loadNetworkBundle>>
type Settings = {
  id: string
  name: string
  closedEdgeIds: readonly string[]
  mode: 'ue' | 'so'
  seed: number
}
type Timeline = { past: Settings[]; present: Settings; future: Settings[]; revision: number }
type RunState = {
  status: 'idle' | 'running' | 'complete' | 'error'
  revision?: number
  iterations?: number
  error?: string
  result?: AssignmentResult
}

const initialSettings: Settings = {
  id: 'local-experiment',
  name: 'My experiment',
  closedEdgeIds: [],
  mode: 'ue',
  seed: 1,
}
const initialTimeline: Timeline = { past: [], present: initialSettings, future: [], revision: 0 }
const storageKey = 'kathmandu-flow.scenario'
export const cityGapTolerance = 1e-3

function networkReference(bundle: Bundle) {
  return {
    baseNetworkVersion: bundle.network.version,
    demandVersion: bundle.manifest.demand.version,
    knownEdgeIds: new Set(bundle.network.edges.map(({ id }) => id)),
  }
}

function scenarioDocument(bundle: Bundle, settings: Settings) {
  return serializeScenario({
    ...settings,
    baseNetworkVersion: bundle.network.version,
    demandVersion: bundle.manifest.demand.version,
  })
}

function readStoredSettings(bundle: Bundle) {
  try {
    const text = localStorage.getItem(storageKey)
    return text ? parseScenario(text, networkReference(bundle)) : initialSettings
  } catch {
    return initialSettings
  }
}

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'The simulation could not complete.'
}

export function useExperiment(persist = true) {
  const [bundle, setBundle] = useState<Bundle>()
  const [loadError, setLoadError] = useState('')
  const [loadAttempt, setLoadAttempt] = useState(0)
  const [timeline, setTimeline] = useState<Timeline>(initialTimeline)
  const [baselineRun, setBaselineRun] = useState<RunState>({ status: 'idle' })
  const [experimentRun, setExperimentRun] = useState<RunState>({ status: 'idle' })
  const [announcement, setAnnouncement] = useState('')
  const experimentClient = useRef<ReturnType<typeof createAssignmentClient> | null>(null)
  const experimentToken = useRef(0)
  const { present: settings, revision } = timeline

  useEffect(() => {
    let active = true
    void loadNetworkBundle()
      .then((loaded) => {
        if (!active) return
        setTimeline({
          ...initialTimeline,
          present: persist ? readStoredSettings(loaded) : initialSettings,
        })
        setBundle(loaded)
      })
      .catch((error: unknown) => {
        if (active) setLoadError(errorMessage(error))
      })
    return () => {
      active = false
    }
  }, [loadAttempt, persist])

  useEffect(() => {
    if (!bundle || !persist) return
    try {
      localStorage.setItem(storageKey, scenarioDocument(bundle, settings))
    } catch {
      // The browser may block storage, while JSON export remains available.
    }
  }, [bundle, settings, persist])

  useEffect(() => {
    if (!bundle) return
    let active = true
    const client = createAssignmentClient()
    setBaselineRun({ status: 'running' })
    void client
      .run({
        network: bundle.network,
        mode: settings.mode,
        seed: settings.seed,
        scenarioVersion: 0,
        relativeGapTolerance: cityGapTolerance,
        onProgress: ({ iterations }) => {
          if (active) setBaselineRun({ status: 'running', iterations })
        },
      })
      .then(
        (result) => {
          if (active) setBaselineRun({ status: 'complete', result })
        },
        (error: unknown) => {
          if (active) setBaselineRun({ status: 'error', error: errorMessage(error) })
        },
      )
    return () => {
      active = false
      client.dispose()
    }
  }, [bundle, settings.mode, settings.seed])

  useEffect(
    () => () => {
      experimentToken.current++
      experimentClient.current?.dispose()
    },
    [],
  )

  const closedEdges = useMemo(() => new Set(settings.closedEdgeIds), [settings.closedEdgeIds])
  const closedRoads = useMemo(
    () =>
      (bundle?.roads ?? []).filter(
        (road) =>
          road.flowEdgeIds.length > 0 && road.flowEdgeIds.every((id) => closedEdges.has(id)),
      ),
    [bundle, closedEdges],
  )

  function stopRun(message = '') {
    experimentToken.current++
    experimentClient.current?.cancel()
    setExperimentRun({ status: 'idle' })
    setAnnouncement(message)
  }

  function commit(next: Settings, message: string) {
    stopRun(message)
    setTimeline((before) => ({
      past: [...before.past, before.present],
      present: next,
      future: [],
      revision: before.revision + 1,
    }))
  }

  function toggleRoad(road: Road) {
    const next = new Set(settings.closedEdgeIds)
    const reopen = road.flowEdgeIds.every((id) => next.has(id))
    road.flowEdgeIds.forEach((id) => {
      if (reopen) next.delete(id)
      else next.add(id)
    })
    if (next.size > MAX_CLOSURES) {
      setAnnouncement(
        `This scenario already reaches the limit of ${MAX_CLOSURES} directed closures.`,
      )
      return
    }
    commit(
      { ...settings, closedEdgeIds: [...next] },
      `${road.name} ${reopen ? 'reopened' : 'closed'} in the local scenario.`,
    )
  }

  function undo() {
    stopRun('Previous scenario restored.')
    setTimeline(({ past, present, future, revision: trackRevision }) => {
      const last = past.at(-1)
      if (!last) return { past, present, future, revision: trackRevision }
      return {
        past: past.slice(0, -1),
        present: last,
        future: [present, ...future],
        revision: trackRevision + 1,
      }
    })
  }

  function redo() {
    stopRun('Scenario edit reapplied.')
    setTimeline(({ past, present, future, revision: trackRevision }) => {
      const next = future[0]
      if (!next) return { past, present, future, revision: trackRevision }
      return {
        past: [...past, present],
        present: next,
        future: future.slice(1),
        revision: trackRevision + 1,
      }
    })
  }

  function runExample(road: Road) {
    if (settings.closedEdgeIds.length || !road.flowEdgeIds.length) return
    const next = { ...settings, closedEdgeIds: road.flowEdgeIds }
    commit(next, '')
    return run(next, revision + 1)
  }

  async function run(input = settings, runRevision = revision) {
    if (!bundle) return
    const token = ++experimentToken.current
    const client = experimentClient.current ?? createAssignmentClient()
    experimentClient.current = client
    setExperimentRun({ status: 'running', revision: runRevision })
    setAnnouncement('Simulation started.')
    try {
      const result = await client.run({
        network: bundle.network,
        closedEdgeIds: input.closedEdgeIds,
        mode: input.mode,
        seed: input.seed,
        scenarioVersion: runRevision,
        relativeGapTolerance: cityGapTolerance,
        onProgress: ({ iterations }) => {
          if (token === experimentToken.current)
            setExperimentRun({ status: 'running', revision: runRevision, iterations })
        },
      })
      if (token === experimentToken.current) {
        setExperimentRun({ status: 'complete', revision: runRevision, result })
        setAnnouncement('Simulation complete. Baseline comparison available.')
        return true
      }
    } catch (error) {
      if (token === experimentToken.current) {
        const message = errorMessage(error)
        setExperimentRun({ status: 'error', revision: runRevision, error: message })
        setAnnouncement(message)
      }
    }
  }

  function downloadScenario() {
    if (!bundle) return
    const file = new Blob([scenarioDocument(bundle, settings)], { type: 'application/json' })
    const url = URL.createObjectURL(file)
    const link = document.createElement('a')
    link.href = url
    link.download = 'kathmandu-flow-scenario.json'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    setAnnouncement('Scenario exported.')
  }

  async function importScenario(file: File) {
    if (!bundle) return
    const imported = await readScenarioFile(file, networkReference(bundle))
    commit(imported, 'Scenario imported. Run it to compare with the baseline.')
  }

  return {
    bundle,
    loadError,
    retryLoad: () => {
      setLoadError('')
      setLoadAttempt((attempt) => attempt + 1)
    },
    baselineRun,
    experimentRun,
    result: experimentRun.revision === revision ? experimentRun.result : undefined,
    announcement,
    settings,
    closedEdges,
    closedRoads,
    canUndo: timeline.past.length > 0,
    canRedo: timeline.future.length > 0,
    undo,
    redo,
    reset: () => commit(initialSettings, 'Scenario reset to baseline.'),
    setMode: (mode: Settings['mode']) => commit({ ...settings, mode }, 'Assignment model changed.'),
    toggleRoad,
    run,
    runExample,
    cancel: () => stopRun('Simulation cancelled.'),
    downloadScenario,
    importScenario,
  }
}
