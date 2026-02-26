"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { useAppContext } from "@/lib/app-context"
import { cn } from "@/lib/utils"

const UGANDA_REGIONS = [
  "Acholi", "Ankole", "Buganda", "Bugisu", "Bukedi", "Bunyoro",
  "Busoga", "Karamoja", "Kigezi", "Lango", "Madi", "Sebei",
  "Teso", "Toro", "West Nile",
]

const SYMPTOM_QUESTIONS = [
  "Do you experience frequent episodes of pain in your bones, chest, or joints?",
  "Do you often feel unusually tired or fatigued?",
  "Have you experienced frequent infections or illnesses?",
  "Do you notice yellowing of your skin or eyes (jaundice)?",
  "Do you experience swelling in your hands or feet?",
  "Have you had episodes of shortness of breath or difficulty breathing?",
  "Do you experience delayed growth or development compared to peers?",
]

type Step1Data = {
  age: string
  gender: string
  region: string
  everTested: string
  familyHistory: string
}

export function ScreeningForm() {
  const router = useRouter()
  const { setScreeningData } = useAppContext()
  const [step, setStep] = useState(1)
  const [step1, setStep1] = useState<Step1Data>({
    age: "",
    gender: "",
    region: "",
    everTested: "",
    familyHistory: "",
  })
  const [symptoms, setSymptoms] = useState<(boolean | null)[]>(
    new Array(SYMPTOM_QUESTIONS.length).fill(null)
  )
  const [result, setResult] = useState<{
    score: number
    riskLevel: "low" | "moderate" | "high"
  } | null>(null)

  const step1Valid =
    step1.age !== "" &&
    step1.gender !== "" &&
    step1.region !== "" &&
    step1.everTested !== "" &&
    step1.familyHistory !== ""

  const step2Valid = symptoms.every((s) => s !== null)

  const progressValue = step === 1 ? 33 : step === 2 ? 66 : 100

  function calculateScore() {
    let score = 0
    for (const s of symptoms) {
      if (s === true) score += 1
    }
    if (step1.familyHistory === "yes") score += 2
    const riskLevel: "low" | "moderate" | "high" =
      score <= 2 ? "low" : score <= 5 ? "moderate" : "high"
    return { score, riskLevel }
  }

  function handleSubmitStep2() {
    const res = calculateScore()
    setResult(res)
    setStep(3)
  }

  function handleContinue() {
    const res = result!
    setScreeningData({
      ...step1,
      symptoms: symptoms.map((s) => s === true),
      score: res.score,
      riskLevel: res.riskLevel,
    })
    router.push("/calculator")
  }

  function handleViewResults() {
    const res = result!
    setScreeningData({
      ...step1,
      symptoms: symptoms.map((s) => s === true),
      score: res.score,
      riskLevel: res.riskLevel,
    })
    router.push("/results")
  }

  const riskColors = {
    low: "bg-[#10B981] text-white",
    moderate: "bg-[#F59E0B] text-white",
    high: "bg-[#EF4444] text-white",
  }
  const riskBorderColors = {
    low: "border-[#10B981]",
    moderate: "border-[#F59E0B]",
    high: "border-[#EF4444]",
  }
  const riskLabels = { low: "Low Risk", moderate: "Moderate Risk", high: "High Risk" }

  return (
    <div>
      {/* Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
          <span>
            Step {step} of 3
          </span>
          <span>{progressValue}%</span>
        </div>
        <Progress value={progressValue} className="h-3" />
      </div>

      {/* Step 1: User Info */}
      {step === 1 && (
        <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground mb-4">Your Information</h2>
          <div className="flex flex-col gap-5">
            {/* Age */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Age <span className="text-destructive">*</span>
              </label>
              <select
                value={step1.age}
                onChange={(e) => setStep1({ ...step1, age: e.target.value })}
                className="w-full border border-input bg-card text-foreground rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-ring focus:border-ring outline-none"
              >
                <option value="">Select your age range</option>
                <option value="0-12">0-12 years</option>
                <option value="13-17">13-17 years</option>
                <option value="18-25">18-25 years</option>
                <option value="26-35">26-35 years</option>
                <option value="36-50">36-50 years</option>
                <option value="50+">50+ years</option>
              </select>
            </div>

            {/* Gender */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Gender <span className="text-destructive">*</span>
              </label>
              <div className="flex gap-3">
                {["Male", "Female"].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setStep1({ ...step1, gender: g.toLowerCase() })}
                    className={cn(
                      "flex-1 py-3 rounded-lg border text-sm font-medium transition-colors",
                      step1.gender === g.toLowerCase()
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card text-foreground border-input hover:bg-secondary"
                    )}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {/* Region */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Region/District <span className="text-destructive">*</span>
              </label>
              <select
                value={step1.region}
                onChange={(e) => setStep1({ ...step1, region: e.target.value })}
                className="w-full border border-input bg-card text-foreground rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-ring focus:border-ring outline-none"
              >
                <option value="">Select your region</option>
                {UGANDA_REGIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            {/* Ever tested */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Have you ever been tested for sickle cell? <span className="text-destructive">*</span>
              </label>
              <div className="flex gap-3">
                {["Yes", "No", "Not Sure"].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setStep1({ ...step1, everTested: opt.toLowerCase().replace(" ", "-") })}
                    className={cn(
                      "flex-1 py-3 rounded-lg border text-sm font-medium transition-colors",
                      step1.everTested === opt.toLowerCase().replace(" ", "-")
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card text-foreground border-input hover:bg-secondary"
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Family history */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Does anyone in your family have sickle cell disease or trait? <span className="text-destructive">*</span>
              </label>
              <div className="flex gap-3">
                {["Yes", "No", "Not Sure"].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setStep1({ ...step1, familyHistory: opt.toLowerCase().replace(" ", "-") })}
                    className={cn(
                      "flex-1 py-3 rounded-lg border text-sm font-medium transition-colors",
                      step1.familyHistory === opt.toLowerCase().replace(" ", "-")
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card text-foreground border-input hover:bg-secondary"
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            disabled={!step1Valid}
            onClick={() => setStep(2)}
            className="mt-6 w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-4 rounded-xl text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
          >
            Continue to Symptoms
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Step 2: Symptoms */}
      {step === 2 && (
        <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-foreground mb-1">Symptom Assessment</h2>
          <p className="text-sm text-muted-foreground mb-5">
            Please answer each question honestly. Select Yes or No for each symptom.
          </p>
          <div className="flex flex-col gap-4">
            {SYMPTOM_QUESTIONS.map((q, i) => (
              <div key={i} className="border border-border rounded-lg p-4">
                <p className="text-sm text-foreground mb-3 leading-relaxed">
                  {i + 1}. {q}
                </p>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const newS = [...symptoms]
                      newS[i] = true
                      setSymptoms(newS)
                    }}
                    className={cn(
                      "flex-1 py-2.5 rounded-lg border text-sm font-medium transition-colors",
                      symptoms[i] === true
                        ? "bg-[#F59E0B] text-white border-[#F59E0B]"
                        : "bg-card text-foreground border-input hover:bg-secondary"
                    )}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const newS = [...symptoms]
                      newS[i] = false
                      setSymptoms(newS)
                    }}
                    className={cn(
                      "flex-1 py-2.5 rounded-lg border text-sm font-medium transition-colors",
                      symptoms[i] === false
                        ? "bg-[#10B981] text-white border-[#10B981]"
                        : "bg-card text-foreground border-input hover:bg-secondary"
                    )}
                  >
                    No
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setStep(1)}
              className="flex-1 flex items-center justify-center gap-2 bg-secondary text-secondary-foreground py-4 rounded-xl text-base font-semibold hover:opacity-90 transition-opacity"
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </button>
            <button
              disabled={!step2Valid}
              onClick={handleSubmitStep2}
              className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground py-4 rounded-xl text-base font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
            >
              See Results
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Results */}
      {step === 3 && result && (
        <div className="flex flex-col gap-6">
          <div
            className={cn(
              "bg-card rounded-xl border-2 p-6 shadow-sm text-center",
              riskBorderColors[result.riskLevel]
            )}
          >
            <div className="flex justify-center mb-4">
              <div
                className={cn(
                  "w-20 h-20 rounded-full flex items-center justify-center",
                  riskColors[result.riskLevel]
                )}
              >
                <CheckCircle2 className="w-10 h-10" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-1">Screening Complete</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Based on your answers, your preliminary risk level is:
            </p>
            <div
              className={cn(
                "inline-block px-6 py-2 rounded-full text-lg font-bold",
                riskColors[result.riskLevel]
              )}
            >
              {riskLabels[result.riskLevel]}
            </div>
            <p className="text-sm text-muted-foreground mt-3">
              Score: {result.score} / 9
            </p>
          </div>

          <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
            <h3 className="font-semibold text-foreground mb-2">What does this mean?</h3>
            {result.riskLevel === "low" && (
              <p className="text-sm text-muted-foreground leading-relaxed">
                Your responses suggest a low preliminary risk for sickle cell disease. However, we still recommend getting a confirmatory genotype test, especially if you are planning to start a family. Use the genotype calculator below to check your compatibility with your partner.
              </p>
            )}
            {result.riskLevel === "moderate" && (
              <p className="text-sm text-muted-foreground leading-relaxed">
                Your responses suggest a moderate preliminary risk for sickle cell disease. We recommend getting a hemoglobin electrophoresis test at a certified facility. Use the genotype calculator to understand your family planning risks.
              </p>
            )}
            {result.riskLevel === "high" && (
              <p className="text-sm text-muted-foreground leading-relaxed">
                Your responses suggest a high preliminary risk for sickle cell disease. We strongly recommend visiting a healthcare professional and getting a hemoglobin electrophoresis test as soon as possible. Please use the genotype calculator and find a testing center near you.
              </p>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={handleContinue}
              className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-4 rounded-xl text-base font-semibold hover:opacity-90 transition-opacity"
            >
              Continue to Genotype Calculator
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={handleViewResults}
              className="w-full flex items-center justify-center gap-2 bg-secondary text-secondary-foreground py-4 rounded-xl text-base font-semibold hover:opacity-90 transition-opacity"
            >
              View Full Results
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
