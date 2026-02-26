import { ResultsView } from "@/components/results-view"
import { CounselingSection } from "@/components/counseling-section"

export default function ResultsPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <ResultsView />
      <div className="mt-8">
        <CounselingSection />
      </div>
    </div>
  )
}
