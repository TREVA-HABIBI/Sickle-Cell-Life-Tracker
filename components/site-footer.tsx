import Link from "next/link"
import { Heart } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <Heart className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-bold text-foreground">Sickle Cell Life Tracker</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              A student innovation project from Uganda Christian University for the NCHE Exhibition 2026.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-3 text-sm">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link href="/screening" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Start Screening
              </Link>
              <Link href="/calculator" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Genotype Calculator
              </Link>
              <Link href="/testing" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Find Testing Centers
              </Link>
              <Link href="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-3 text-sm">Contact</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <p>Uganda Christian University</p>
              <p>Gulu University Campus</p>
              <p>NCHE Exhibition: March 26-28, 2026</p>
            </div>
          </div>
        </div>
        <div className="border-t border-border mt-6 pt-6 text-center">
          <p className="text-xs text-muted-foreground">
            {'2026 Sickle Cell Life Tracker. A UCU student project for NCHE Innovation Exhibition.'}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            This tool is for educational and screening purposes only. Always consult a healthcare professional.
          </p>
        </div>
      </div>
    </footer>
  )
}
