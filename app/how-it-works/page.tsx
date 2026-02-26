import Link from "next/link"
import { ArrowRight, ClipboardList, Shield, Calculator, MapPin, BookOpen } from "lucide-react"
import { HowItWorksFaq } from "@/components/how-it-works-faq"

const STEPS = [
  {
    num: 1,
    title: "Complete the Screening Questionnaire",
    desc: "Answer simple questions about your health history, symptoms, and family background. This takes about 2 minutes and helps us assess your preliminary risk level.",
    icon: ClipboardList,
  },
  {
    num: 2,
    title: "Receive Your Risk Score",
    desc: "Get an instant, color-coded risk assessment (Low, Moderate, or High) based on your answers. This is not a diagnosis but a helpful indicator.",
    icon: Shield,
  },
  {
    num: 3,
    title: "Use the Genotype Calculator",
    desc: "Enter your genotype and your partner's genotype to calculate the probability of having a child with sickle cell disease. See a clear Punnett square visualization.",
    icon: Calculator,
  },
  {
    num: 4,
    title: "Find a Testing Center",
    desc: "Locate certified testing facilities near you across Uganda. Know exactly which test to request and what to expect during your visit.",
    icon: MapPin,
  },
  {
    num: 5,
    title: "Learn, Share & Protect",
    desc: "Share your results with your partner, read community stories, and educate your friends and family. Knowledge protects entire communities.",
    icon: BookOpen,
  },
]

export default function HowItWorksPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3 text-balance">
          How It Works
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
          Understanding your sickle cell risk is simple, free, and takes just a few minutes. Here is how the Sickle Cell Life Tracker helps you.
        </p>
      </div>

      {/* Steps */}
      <div className="flex flex-col gap-6 mb-12">
        {STEPS.map((step) => {
          const Icon = step.icon
          return (
            <div key={step.num} className="bg-card rounded-xl border border-border p-6 shadow-sm flex gap-5 items-start">
              <div className="flex flex-col items-center gap-2 flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-lg font-bold">
                  {step.num}
                </div>
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-lg mb-1">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* FAQ */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Frequently Asked Questions</h2>
        <HowItWorksFaq />
      </div>

      {/* CTA */}
      <div className="text-center">
        <Link
          href="/screening"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:opacity-90 transition-opacity"
        >
          Start Screening Now
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  )
}
