"use client"

import React from "react"
import { CounselingSection } from "@/components/counseling-section"

export default function Page() {
  return (
    <main className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Genetic Counseling</h1>
      <CounselingSection />
    </main>
  )
}
