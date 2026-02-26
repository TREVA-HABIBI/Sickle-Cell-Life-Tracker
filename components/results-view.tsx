"use client"

import { useRouter } from "next/navigation"
import { useAppContext } from "@/lib/app-context"
import { Shield, Heart, MapPin, Users, Share2, RotateCcw, Phone, CheckCircle2, AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

const riskColors = {
  low: { bg: "bg-[#10B981]", text: "text-[#10B981]", border: "border-[#10B981]", light: "bg-[#10B981]/10" },
  moderate: { bg: "bg-[#F59E0B]", text: "text-[#F59E0B]", border: "border-[#F59E0B]", light: "bg-[#F59E0B]/10" },
  high: { bg: "bg-[#EF4444]", text: "text-[#EF4444]", border: "border-[#EF4444]", light: "bg-[#EF4444]/10" },
}

const riskLabels = { low: "Low Risk", moderate: "Moderate Risk", high: "High Risk" }

function getOverallMessage(
  screeningLevel?: "low" | "moderate" | "high",
  genotypeLevel?: "low" | "moderate" | "high"
): string {
  if (!screeningLevel && !genotypeLevel) return "Complete the screening and genotype calculator to see your full results."
  if (screeningLevel && !genotypeLevel) return "You have completed the symptom screening. Use the Genotype Calculator for a complete risk picture."
  if (!screeningLevel && genotypeLevel) return "You have completed the genotype calculation. Take the screening questionnaire for a more comprehensive risk assessment."

  const levels = [screeningLevel, genotypeLevel].filter(Boolean)
  if (levels.every((l) => l === "low")) {
    return "Based on both your symptom screening and genotype analysis, your overall risk appears to be low. We still recommend periodic check-ups and genotype testing if you have not been tested."
  }
  if (levels.some((l) => l === "high")) {
    return "Your results indicate a high risk in one or more areas. We strongly recommend consulting a healthcare professional, getting tested at a certified facility, and speaking with a genetic counselor."
  }
  return "Your results indicate a moderate risk. We recommend getting a hemoglobin electrophoresis test and consulting with a healthcare professional for personalized guidance."
}

function getRecommendations(
  screeningLevel?: "low" | "moderate" | "high",
  genotypeLevel?: "low" | "moderate" | "high"
): string[] {
  const recs: string[] = []
  recs.push("Get a hemoglobin electrophoresis test at a certified facility to confirm your genotype")
  if (screeningLevel === "high" || genotypeLevel === "high") {
    recs.push("Consult a genetic counselor for family planning advice")
    recs.push("Visit a healthcare professional as soon as possible")
    recs.push("Learn about sickle cell management options")
  }
  if (screeningLevel === "moderate" || genotypeLevel === "moderate") {
    recs.push("Consider genetic counseling before starting a family")
    recs.push("Schedule a check-up with your healthcare provider")
  }
  recs.push("Share your results with your partner and family")
  recs.push("Educate your community about sickle cell screening")
  return recs
}

export function ResultsView() {
  const router = useRouter()
  const { screeningData, genotypeData, setScreeningData, setGenotypeData } = useAppContext()
  const [copied, setCopied] = useState(false)

  const hasAnyData = screeningData || genotypeData

  if (!hasAnyData) {
    return (
      <div className="text-center py-12">
        <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
        <h2 className="text-xl font-bold text-foreground mb-2">No Results Yet</h2>
        <p className="text-muted-foreground mb-6">
          Complete the screening questionnaire or genotype calculator to see your results here.
        </p>
        <button
          onClick={() => router.push("/screening")}
          className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
        >
          Start Screening
        </button>
      </div>
    )
  }

  const overallMessage = getOverallMessage(screeningData?.riskLevel, genotypeData?.riskLevel)
  const recommendations = getRecommendations(screeningData?.riskLevel, genotypeData?.riskLevel)

  function handleShare() {
    let text = "Sickle Cell Life Tracker - My Results\n\n"
    if (screeningData) {
      text += `Symptom Screening: ${riskLabels[screeningData.riskLevel]} (Score: ${screeningData.score}/9)\n`
    }
    if (genotypeData) {
      text += `Genotype Risk: ${genotypeData.riskPercentage}% chance (${genotypeData.yourGenotype} + ${genotypeData.partnerGenotype})\n`
    }
    text += "\nLearn more at: Sickle Cell Life Tracker"
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  function handleStartOver() {
    setScreeningData(null)
    setGenotypeData(null)
    router.push("/screening")
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Your Results</h1>
        <p className="text-muted-foreground">Here is a summary of your sickle cell risk assessment</p>
      </div>

      {/* Symptom Risk Card */}
      {screeningData && (
        <div className={cn("bg-card rounded-xl border-2 p-6 shadow-sm", riskColors[screeningData.riskLevel].border)}>
          <div className="flex items-start gap-4">
            <div className={cn("w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0", riskColors[screeningData.riskLevel].bg)}>
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-1">Symptom Screening</h3>
              <div className={cn("inline-block px-3 py-1 rounded-full text-xs font-bold text-white mb-2", riskColors[screeningData.riskLevel].bg)}>
                {riskLabels[screeningData.riskLevel]}
              </div>
              <p className="text-sm text-muted-foreground">
                Score: {screeningData.score} / 9 | Age: {screeningData.age} | Region: {screeningData.region}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Genetic Risk Card */}
      {genotypeData && (
        <div className={cn("bg-card rounded-xl border-2 p-6 shadow-sm", riskColors[genotypeData.riskLevel].border)}>
          <div className="flex items-start gap-4">
            <div className={cn("w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0", riskColors[genotypeData.riskLevel].bg)}>
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-1">Genotype Compatibility</h3>
              <div className={cn("inline-block px-3 py-1 rounded-full text-xs font-bold text-white mb-2", riskColors[genotypeData.riskLevel].bg)}>
                {genotypeData.riskPercentage}% Risk
              </div>
              <p className="text-sm text-muted-foreground">
                {genotypeData.yourGenotype} + {genotypeData.partnerGenotype}
              </p>
              <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                {genotypeData.explanation}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Overall Message */}
      <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
        <h3 className="font-semibold text-foreground mb-2">Overall Assessment</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{overallMessage}</p>
      </div>

      {/* Recommendations */}
      <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
        <h3 className="font-semibold text-foreground mb-3">Recommendations</h3>
        <ul className="flex flex-col gap-2.5">
          {recommendations.map((rec, i) => (
            <li key={i} className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#10B981] flex-shrink-0 mt-0.5" />
              <span className="text-sm text-muted-foreground leading-relaxed">{rec}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => router.push("/testing")}
          className="flex flex-col items-center gap-1.5 bg-card border border-border rounded-xl p-4 hover:bg-secondary transition-colors"
        >
          <MapPin className="w-5 h-5 text-primary" />
          <span className="text-xs font-medium text-foreground">Find Testing</span>
        </button>
        <button
          onClick={() => router.push("/community")}
          className="flex flex-col items-center gap-1.5 bg-card border border-border rounded-xl p-4 hover:bg-secondary transition-colors"
        >
          <Users className="w-5 h-5 text-primary" />
          <span className="text-xs font-medium text-foreground">Community</span>
        </button>
        <button
          onClick={handleShare}
          className="flex flex-col items-center gap-1.5 bg-card border border-border rounded-xl p-4 hover:bg-secondary transition-colors"
        >
          <Share2 className="w-5 h-5 text-primary" />
          <span className="text-xs font-medium text-foreground">
            {copied ? "Copied!" : "Share Result"}
          </span>
        </button>
        <button
          onClick={() => router.push("/testing")}
          className="flex flex-col items-center gap-1.5 bg-card border border-border rounded-xl p-4 hover:bg-secondary transition-colors"
        >
          <Phone className="w-5 h-5 text-primary" />
          <span className="text-xs font-medium text-foreground">Get Help</span>
        </button>
      </div>

      <button
        onClick={handleStartOver}
        className="w-full flex items-center justify-center gap-2 bg-secondary text-secondary-foreground py-4 rounded-xl text-base font-semibold hover:opacity-90 transition-opacity"
      >
        <RotateCcw className="w-5 h-5" />
        Start Over
      </button>
    </div>
  )
}
