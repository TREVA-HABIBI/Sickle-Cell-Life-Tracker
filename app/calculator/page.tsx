import { GenotypeCalculator } from "@/components/genotype-calculator"

export default function CalculatorPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
          Genotype Risk Calculator
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          Enter your genotype and your partner's genotype to see the probability of having a child with sickle cell disease.
        </p>
      </div>
      <GenotypeCalculator />
    </div>
  )
}
