"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { AlertTriangle, ArrowRight } from "lucide-react"
import { calculateGenotypeRisk, type GenotypeOption } from "@/lib/genotype-calculator"
import { useAppContext } from "@/lib/app-context"
import { cn } from "@/lib/utils"

const GENOTYPE_OPTIONS = ["AA", "AS", "SS", "AC", "SC", "Unknown"]

const riskColors = {
  low: { bg: "bg-[#10B981]", text: "text-[#10B981]", border: "border-[#10B981]", light: "bg-[#10B981]/10" },
  moderate: { bg: "bg-[#F59E0B]", text: "text-[#F59E0B]", border: "border-[#F59E0B]", light: "bg-[#F59E0B]/10" },
  high: { bg: "bg-[#EF4444]", text: "text-[#EF4444]", border: "border-[#EF4444]", light: "bg-[#EF4444]/10" },
}

const riskLabels = { low: "Low Risk", moderate: "Moderate Risk", high: "High Risk" }

function PunnettSquare({ square, genotype1, genotype2 }: {
  square: string[][]
  genotype1: string
  genotype2: string
}) {
  const alleles1 = [genotype1[0], genotype1[1]]
  const alleles2 = [genotype2[0], genotype2[1]]

  function getCellColor(genotype: string) {
    if (genotype === "SS" || genotype === "CS" || genotype === "SC") return "bg-[#EF4444]/15 text-[#EF4444]"
    if (genotype === "AS" || genotype === "SA" || genotype === "AC" || genotype === "CA") return "bg-[#F59E0B]/15 text-[#F59E0B]"
    return "bg-[#10B981]/15 text-[#10B981]"
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <table className="w-full">
        <thead>
          <tr>
            <th className="bg-secondary p-3 text-xs font-medium text-muted-foreground border-r border-b border-border" />
            {alleles2.map((a, i) => (
              <th key={i} className="bg-secondary p-3 text-center text-sm font-bold text-primary border-b border-border">
                {a}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {alleles1.map((a1, i) => (
            <tr key={i}>
              <td className="bg-secondary p-3 text-center text-sm font-bold text-primary border-r border-border">
                {a1}
              </td>
              {square[i].map((cell, j) => (
                <td key={j} className={cn("p-3 text-center text-sm font-bold border border-border", getCellColor(cell))}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function GenotypeCalculator() {
  const router = useRouter()
  const { setGenotypeData, genotypeData, screeningData } = useAppContext()
  const [genotype1, setGenotype1] = useState("")
  const [genotype2, setGenotype2] = useState("")

  const hasUnknown = genotype1 === "Unknown" || genotype2 === "Unknown"
  const bothSelected = genotype1 !== "" && genotype2 !== "" && !hasUnknown

  const result = bothSelected
    ? calculateGenotypeRisk(genotype1 as GenotypeOption, genotype2 as GenotypeOption)
    : null

  useEffect(() => {
    if (!result) return

    const newData = {
      yourGenotype: genotype1,
      partnerGenotype: genotype2,
      riskPercentage: result.percentage,
      riskLevel: result.riskLevel,
      explanation: result.explanation,
    }

    try {
      const prevStr = genotypeData ? JSON.stringify(genotypeData) : null
      const newStr = JSON.stringify(newData)
      if (prevStr === newStr) return
      setGenotypeData(newData)
    } catch (e) {
      // fail safe: still attempt to set
      setGenotypeData(newData)
    }
  }, [result, genotype1, genotype2, setGenotypeData, genotypeData])

  return (
    <div className="flex flex-col gap-6">
      {/* Input Card */}
      <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-foreground mb-4">Enter Genotypes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              Your Genotype
            </label>
            <select
              value={genotype1}
              onChange={(e) => setGenotype1(e.target.value)}
              className="w-full border border-input bg-card text-foreground rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-ring focus:border-ring outline-none"
            >
              <option value="">Select genotype</option>
              {GENOTYPE_OPTIONS.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              {"Partner's Genotype"}
            </label>
            <select
              value={genotype2}
              onChange={(e) => setGenotype2(e.target.value)}
              className="w-full border border-input bg-card text-foreground rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-ring focus:border-ring outline-none"
            >
              <option value="">Select genotype</option>
              {GENOTYPE_OPTIONS.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Unknown Warning */}
      {hasUnknown && (
        <div className="bg-[#F59E0B]/10 border border-[#F59E0B] rounded-xl p-5 flex gap-4 items-start">
          <AlertTriangle className="w-6 h-6 text-[#F59E0B] flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-foreground mb-1">Genotype Unknown</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              You or your partner have not been tested yet. It is important to know your genotype before making family planning decisions. Please visit a testing center to find out your genotype.
            </p>
            <button
              onClick={() => {
                try {
                  router.push("/testing")
                } catch (e) {
                  console.error("Navigation error:", e)
                }
              }}
              className="inline-flex items-center gap-2 bg-[#F59E0B] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Find Testing Centers
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Result */}
      {result && (
        <>
          {/* Risk percentage */}
          <div className={cn("rounded-xl border-2 p-6 shadow-sm text-center", riskColors[result.riskLevel].border, riskColors[result.riskLevel].light)}>
            <p className="text-sm text-muted-foreground mb-2">
              Chance of child having Sickle Cell Disease
            </p>
            <p className={cn("text-5xl font-bold mb-2", riskColors[result.riskLevel].text)}>
              {result.percentage}%
            </p>
            <div className={cn("inline-block px-4 py-1.5 rounded-full text-sm font-bold text-white", riskColors[result.riskLevel].bg)}>
              {riskLabels[result.riskLevel]}
            </div>
          </div>

          {/* Explanation */}
          <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
            <h3 className="font-semibold text-foreground mb-2">What This Means</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{result.explanation}</p>
          </div>

          {/* Punnett Square */}
          <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
            <h3 className="font-semibold text-foreground mb-1">Punnett Square</h3>
            <p className="text-xs text-muted-foreground mb-4">
              This shows all possible genotype combinations for your children
            </p>
            <PunnettSquare
              square={result.punnettSquare}
              genotype1={genotype1}
              genotype2={genotype2}
            />
            {/* Offspring ratios */}
            <div className="mt-4 flex flex-wrap gap-3">
              {Object.entries(result.offspringRatios).map(([genotype, pct]) => (
                <div key={genotype} className="bg-secondary rounded-lg px-3 py-2 text-center">
                  <p className="text-sm font-bold text-foreground">{genotype}</p>
                  <p className="text-xs text-muted-foreground">{pct}%</p>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3">
            <button
              onClick={() => {
                try {
                  router.push("/results")
                } catch (e) {
                  console.error("Navigation error:", e)
                }
              }}
              className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-4 rounded-xl text-base font-semibold hover:opacity-90 transition-opacity"
            >
              {screeningData ? "View Full Results" : "View Results Summary"}
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => {
                try {
                  router.push("/testing")
                } catch (e) {
                  console.error("Navigation error:", e)
                }
              }}
              className="w-full flex items-center justify-center gap-2 bg-secondary text-secondary-foreground py-4 rounded-xl text-base font-semibold hover:opacity-90 transition-opacity"
            >
              Find Testing Centers
            </button>
          </div>
        </>
      )}
    </div>
  )
}
