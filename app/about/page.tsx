import Link from "next/link"
import { Heart, GraduationCap, Target, Users, ArrowRight } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
          About This Project
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
          The story behind the Sickle Cell Life Tracker and our mission to empower Ugandan communities through accessible health education.
        </p>
      </div>

      <div className="flex flex-col gap-8">
        {/* Project Story */}
        <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Heart className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">Our Story</h2>
          </div>
          <div className="flex flex-col gap-4 text-sm text-muted-foreground leading-relaxed">
            <p>
              The Sickle Cell Life Tracker was born from a simple but urgent observation: too many Ugandans discover their sickle cell status too late. In a country where approximately 20% of the population carries the sickle cell trait, early screening and education can save lives and prevent suffering.
            </p>
            <p>
              As students at Uganda Christian University (UCU), we witnessed firsthand how limited access to genetic screening information affects families in our communities. Many couples only discover incompatible genotypes after having children with sickle cell disease, leading to preventable pain and hardship.
            </p>
            <p>
              This project was developed as part of our commitment to using technology for social impact. We believe that accessible, easy-to-understand health tools can empower individuals and communities to make informed decisions about their health and family planning.
            </p>
          </div>
        </div>

        {/* Mission */}
        <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Target className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">Our Mission</h2>
          </div>
          <div className="flex flex-col gap-3">
            {[
              "Make sickle cell screening accessible to every Ugandan through mobile technology",
              "Educate communities about the importance of genotype testing before marriage and family planning",
              "Reduce the incidence of sickle cell disease through informed decision-making",
              "Connect people with certified testing facilities and support resources",
              "Break the stigma around sickle cell disease through community stories and awareness",
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                  {i + 1}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-lg font-semibold text-foreground">The Team</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            We are a team of passionate students from Uganda Christian University, combining our skills in software engineering, nursing, and design to create impact in our communities.
          </p>
          <div className="bg-secondary/50 rounded-lg p-4 text-center">
            <p className="text-sm font-medium text-foreground">Uganda Christian University</p>
            <p className="text-xs text-muted-foreground">Department of Computer Science & Information Technology</p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/screening"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:opacity-90 transition-opacity"
          >
            Try the Screening Tool
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  )
}
