import { ScreeningForm } from "@/components/screening-form"

export default function ScreeningPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
          Sickle Cell Risk Screening
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          Answer a few simple questions to assess your preliminary risk. This takes about 2 minutes.
        </p>
      </div>
      <ScreeningForm />
    </div>
  )
}
