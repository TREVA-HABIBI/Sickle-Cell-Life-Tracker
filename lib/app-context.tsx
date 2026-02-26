"use client"

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react"

export type ScreeningData = {
  age: string
  gender: string
  region: string
  everTested: string
  familyHistory: string
  symptoms: boolean[]
  score: number
  riskLevel: "low" | "moderate" | "high"
}

export type GenotypeData = {
  yourGenotype: string
  partnerGenotype: string
  riskPercentage: number
  riskLevel: "low" | "moderate" | "high"
  explanation: string
}

export type CommunityStory = {
  id: string
  name: string
  age: string
  story: string
  date: string
}

type AppContextType = {
  screeningData: ScreeningData | null
  setScreeningData: (data: ScreeningData | null) => void
  genotypeData: GenotypeData | null
  setGenotypeData: (data: GenotypeData | null) => void
  communityStories: CommunityStory[]
  addCommunityStory: (story: Omit<CommunityStory, "id" | "date">) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

const DEFAULT_STORIES: CommunityStory[] = [
  {
    id: "1",
    name: "Sarah M.",
    age: "28",
    story: "I discovered I carry the AS trait after using this screening tool. My partner and I both got tested before our wedding, and we were able to make an informed decision about starting a family. Knowledge is truly power.",
    date: "2026-01-15",
  },
  {
    id: "2",
    name: "David O.",
    age: "34",
    story: "Growing up in Gulu, I lost my younger brother to sickle cell disease. I wish we had access to tools like this earlier. Now I make sure every young person in my community knows about genotype testing.",
    date: "2026-02-01",
  },
  {
    id: "3",
    name: "Grace N.",
    age: "22",
    story: "As a nursing student at UCU, this project opened my eyes to how prevalent sickle cell is in Uganda. I have been volunteering to help educate communities in Acholi about the importance of genetic screening.",
    date: "2026-02-10",
  },
  {
    id: "4",
    name: "James K.",
    age: "31",
    story: "My wife and I are both AS carriers. After learning about our 25% risk, we worked closely with our doctor and are now proud parents of a healthy baby girl. Early knowledge helped us prepare.",
    date: "2026-02-20",
  },
  {
    id: "5",
    name: "Amina B.",
    age: "26",
    story: "I never knew sickle cell was so common in our region. After screening, I encouraged my entire family to get tested. Three of us turned out to be carriers. Now we can plan wisely.",
    date: "2026-03-05",
  },
]

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [screeningData, setScreeningDataState] = useState<ScreeningData | null>(null)
  const [genotypeData, setGenotypeDataState] = useState<GenotypeData | null>(null)
  const [communityStories, setCommunityStories] = useState<CommunityStory[]>(DEFAULT_STORIES)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const savedScreening = localStorage.getItem("sclt_screening")
      const savedGenotype = localStorage.getItem("sclt_genotype")
      const savedStories = localStorage.getItem("sclt_stories")
      if (savedScreening) setScreeningDataState(JSON.parse(savedScreening))
      if (savedGenotype) setGenotypeDataState(JSON.parse(savedGenotype))
      if (savedStories) {
        const parsed = JSON.parse(savedStories) as CommunityStory[]
        const allIds = new Set(parsed.map((s) => s.id))
        const mergedStories = [...parsed]
        for (const ds of DEFAULT_STORIES) {
          if (!allIds.has(ds.id)) mergedStories.push(ds)
        }
        setCommunityStories(mergedStories)
      }
    } catch {
      // ignore parse errors
    }
    setLoaded(true)
  }, [])

  const setScreeningData = useCallback((data: ScreeningData | null) => {
    setScreeningDataState(data)
    if (data) localStorage.setItem("sclt_screening", JSON.stringify(data))
    else localStorage.removeItem("sclt_screening")
  }, [])

  const setGenotypeData = useCallback((data: GenotypeData | null) => {
    setGenotypeDataState((prev) => {
      const prevStr = prev ? JSON.stringify(prev) : null
      const newStr = data ? JSON.stringify(data) : null
      if (prevStr === newStr) return prev
      if (data) localStorage.setItem("sclt_genotype", newStr as string)
      else localStorage.removeItem("sclt_genotype")
      return data
    })
  }, [])

  const addCommunityStory = useCallback(
    (story: Omit<CommunityStory, "id" | "date">) => {
      const newStory: CommunityStory = {
        ...story,
        id: Date.now().toString(),
        date: new Date().toISOString().split("T")[0],
      }
      setCommunityStories((prev) => {
        const updated = [newStory, ...prev]
        localStorage.setItem("sclt_stories", JSON.stringify(updated))
        return updated
      })
    },
    []
  )

  const value = useMemo(
    () => ({
      screeningData,
      setScreeningData,
      genotypeData,
      setGenotypeData,
      communityStories,
      addCommunityStory,
    }),
    [screeningData, genotypeData, communityStories, setScreeningData, setGenotypeData, addCommunityStory]
  )

  if (!loaded) return null

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) throw new Error("useAppContext must be used within AppProvider")
  return context
}
