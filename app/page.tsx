import Link from "next/link"
import { Heart, Shield, Users, ClipboardList, Calculator, ArrowRight, MapPin, BookOpen } from "lucide-react"

const STATS = [
  { value: "20%", label: "of Ugandans carry the sickle cell trait (AS)", icon: Users },
  { value: "25,000+", label: "children born with SCD in Uganda yearly", icon: Heart },
  { value: "80%", label: "of SCD deaths are preventable with early screening", icon: Shield },
]

const STEPS = [
  { num: 1, title: "Answer Screening Questions", desc: "Simple symptom and history questions", icon: ClipboardList },
  { num: 2, title: "Get Your Risk Score", desc: "Instant color-coded risk assessment", icon: Shield },
  { num: 3, title: "Check Genotype Compatibility", desc: "Calculate your couple risk", icon: Calculator },
  { num: 4, title: "Find Testing Centers", desc: "Locate facilities near you in Uganda", icon: MapPin },
  { num: 5, title: "Learn & Share", desc: "Educate your community", icon: BookOpen },
]

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/30" />
        <div className="relative max-w-6xl mx-auto px-4 py-16 md:py-24">
          <div className="flex flex-col md:flex-row items-stretch">
            <div className="md:w-1/2 flex items-center">
              <div className="text-center md:text-left max-w-3xl">
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6">
                  <Heart className="w-4 h-4" />
                  NCHE Innovation Exhibition 2026
                </div>
                <h1 className="text-3xl md:text-5xl font-bold text-foreground leading-tight text-balance mb-4">
                  Sickle Cell Life Tracker
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty mb-8 max-w-2xl">
                  Understand your risk. Make informed decisions. Protect your family.
                </p>
                <div className="flex flex-col sm:flex-row items-center md:items-start justify-center md:justify-start gap-4">
                  <Link
                    href="/screening"
                    className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:opacity-90 transition-opacity w-full sm:w-auto justify-center"
                  >
                    Start Screening Now
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link
                    href="/how-it-works"
                    className="inline-flex items-center gap-2 bg-card text-foreground border border-border px-8 py-4 rounded-xl text-lg font-medium hover:bg-secondary transition-colors w-full sm:w-auto justify-center"
                  >
                    How It Works
                  </Link>
                </div>
              </div>
            </div>

            {/* background image applied to section on md+ via Tailwind classes */}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-6xl mx-auto px-4 -mt-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {STATS.map((stat) => {
            const Icon = stat.icon
            return (
              <div
                key={stat.label}
                className="bg-card rounded-xl border border-border p-6 shadow-sm flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{stat.label}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* How It Works Preview */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2 text-balance">
            How It Works
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Five simple steps to understand your sickle cell risk and protect your family
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {STEPS.map((step) => {
            const Icon = step.icon
            return (
              <div key={step.num} className="bg-card rounded-xl border border-border p-5 text-center shadow-sm">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold mx-auto mb-3">
                  {step.num}
                </div>
                <Icon className="w-6 h-6 text-primary mx-auto mb-2" />
                <h3 className="font-semibold text-foreground text-sm mb-1">{step.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="bg-primary rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-3 text-balance">
            Knowledge is the first step to protection
          </h2>
          <p className="text-primary-foreground/80 mb-6 max-w-xl mx-auto">
            Take the free screening questionnaire now and learn about your sickle cell risk in just 3 minutes.
          </p>
          <Link
            href="/screening"
            className="inline-flex items-center gap-2 bg-card text-primary px-8 py-4 rounded-xl text-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Begin Free Screening
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Branding */}
      <section className="max-w-6xl mx-auto px-4 pb-12">
        <div className="bg-card rounded-xl border border-border p-6 text-center">
          <p className="text-sm text-muted-foreground mb-2">A Student Innovation Project</p>
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <div className="text-center">
              <p className="font-bold text-foreground">UCU</p>
              <p className="text-xs text-muted-foreground">Uganda Christian University</p>
            </div>
            <div className="w-px h-8 bg-border" />
            <div className="text-center">
              <p className="font-bold text-foreground">NCHE 2026</p>
              <p className="text-xs text-muted-foreground">Innovation Exhibition</p>
            </div>
            <div className="w-px h-8 bg-border" />
            <div className="text-center">
              <p className="font-bold text-foreground">Gulu University</p>
              <p className="text-xs text-muted-foreground">March 26-28, 2026</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
