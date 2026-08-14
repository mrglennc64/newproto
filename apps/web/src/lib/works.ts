import { useCallback, useEffect, useState } from "react"

export type Contributor = {
  id: string
  name: string
  role: 'writer' | 'composer' | 'producer' | 'performer' | 'publisher'
  share: number
  email?: string
  status?: 'pending' | 'confirmed'
  ipiNumber?: string
}

export type Work = {
  id: string
  title: string
  isrc?: string
  iswc?: string
  alternativeTitles: string[]
  contributors: Contributor[]
  genres: string[]
  territories: string[]
  releaseDate?: string
  duration?: number
  recordingLabel?: string
  publisher?: string
  performingRights?: { stim: boolean }
  earnings: {
    total: number
    byTerritory: Record<string, number>
    bySource: Record<string, number>
    lastUpdated: string
  }
  status: 'active' | 'inactive' | 'disputed'
  createdAt: string
  updatedAt: string
}

// Map a DB work row (from /api/works) to the UI Work shape.
function fromApi(row: any): Work {
  return {
    id: row.id,
    title: row.title,
    isrc: row.isrc ?? undefined,
    iswc: row.iswc ?? undefined,
    alternativeTitles: [],
    contributors: (row.contributors ?? []).map((c: any) => ({
      id: c.id,
      name: c.name,
      role: c.role,
      share: c.share ?? 0,
      email: c.email ?? undefined,
      status: c.status,
      ipiNumber: c.ipiNumber ?? undefined,
    })),
    genres: row.genres ? String(row.genres).split(",").filter(Boolean) : [],
    territories: row.territories ? String(row.territories).split(",").filter(Boolean) : [],
    releaseDate: row.releaseDate ? String(row.releaseDate).slice(0, 10) : undefined,
    duration: row.durationSec ?? undefined,
    recordingLabel: row.recordingLabel ?? undefined,
    publisher: row.publisher ?? undefined,
    performingRights: { stim: true },
    // Earnings arrive with the royalty processor (Phase 3); zero until then.
    earnings: { total: 0, byTerritory: {}, bySource: {}, lastUpdated: String(row.updatedAt).slice(0, 10) },
    status: row.status,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  }
}

export function useWorks() {
  const [works, setWorks] = useState<Work[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    territory: '',
    contributor: '',
    dateRange: { from: '', to: '' }
  })

  const reload = useCallback(async () => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/works', { cache: 'no-store' })
      if (res.ok) setWorks((await res.json()).map(fromApi))
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    reload()
  }, [reload])

  const filteredWorks = works.filter(work => {
    if (filters.status !== 'all' && work.status !== filters.status) return false
    if (filters.territory && !work.territories.includes(filters.territory)) return false
    if (filters.search && !(
      work.title.toLowerCase().includes(filters.search.toLowerCase()) ||
      (work.iswc && work.iswc.toLowerCase().includes(filters.search.toLowerCase())) ||
      work.contributors.some(c => c.name.toLowerCase().includes(filters.search.toLowerCase()))
    )) return false
    return true
  })

  const totalEarnings = works.reduce((sum, w) => sum + w.earnings.total, 0)

  // Persist a new work; returns the created work (with the server id).
  async function addWork(newWork: Work): Promise<Work> {
    const res = await fetch('/api/works', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: newWork.title,
        isrc: newWork.isrc,
        iswc: newWork.iswc,
        genres: newWork.genres,
        territories: newWork.territories,
        releaseDate: newWork.releaseDate,
        durationSec: newWork.duration,
        recordingLabel: newWork.recordingLabel,
        publisher: newWork.publisher,
        contributors: newWork.contributors.map(c => ({
          name: c.name,
          role: c.role,
          share: c.share,
          email: c.email,
          ipiNumber: c.ipiNumber,
          pro: (c as any).pro,
        })),
      }),
    })
    if (!res.ok) {
      const body = await res.json().catch(() => ({}))
      throw new Error(body.error ?? `create failed (${res.status})`)
    }
    const created = fromApi(await res.json())
    setWorks(prev => [created, ...prev])
    return created
  }

  return {
    works,
    filteredWorks,
    filters,
    setFilters: (newFilters: Partial<typeof filters>) => setFilters(f => ({ ...f, ...newFilters })),
    totalEarnings,
    isLoading,
    reload,
    addWork
  }
}
