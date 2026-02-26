export type GenotypeOption = "AA" | "AS" | "SS" | "AC" | "SC"

export type GenotypeResult = {
  percentage: number
  riskLevel: "low" | "moderate" | "high"
  explanation: string
  punnettSquare: string[][]
  offspringRatios: Record<string, number>
}

/**
 * Full genotype risk matrix: chance of child having Sickle Cell Disease (SS or SC)
 */
const RISK_MATRIX: Record<string, Record<string, number>> = {
  AA: { AA: 0, AS: 0, SS: 0, AC: 0, SC: 0 },
  AS: { AA: 0, AS: 25, SS: 50, AC: 25, SC: 50 },
  SS: { AA: 0, AS: 50, SS: 100, AC: 50, SC: 75 },
  AC: { AA: 0, AS: 25, SS: 50, AC: 0, SC: 25 },
  SC: { AA: 0, AS: 50, SS: 75, AC: 25, SC: 75 },
}

function getPunnettSquare(g1: GenotypeOption, g2: GenotypeOption): string[][] {
  const alleles1 = [g1[0], g1[1]]
  const alleles2 = [g2[0], g2[1]]
  return alleles1.map((a1) => alleles2.map((a2) => {
    const pair = [a1, a2].sort().join("")
    // Normalize: AA, AS, AC, SS, SC, CC
    return pair
  }))
}

function getOffspringRatios(square: string[][]): Record<string, number> {
  const counts: Record<string, number> = {}
  const total = square.flat().length
  for (const genotype of square.flat()) {
    counts[genotype] = (counts[genotype] || 0) + 1
  }
  const ratios: Record<string, number> = {}
  for (const [key, count] of Object.entries(counts)) {
    ratios[key] = Math.round((count / total) * 100)
  }
  return ratios
}

function getRiskLevel(percentage: number): "low" | "moderate" | "high" {
  if (percentage === 0) return "low"
  if (percentage <= 25) return "moderate"
  return "high"
}

function getExplanation(g1: GenotypeOption, g2: GenotypeOption, percentage: number, riskLevel: string): string {
  if (percentage === 0) {
    return `Great news! With genotypes ${g1} and ${g2}, there is no risk of having a child with sickle cell disease. Your children will not inherit the sickle cell gene combination.`
  }
  if (riskLevel === "moderate") {
    return `With genotypes ${g1} and ${g2}, there is a ${percentage}% chance your child could have sickle cell disease. We recommend consulting a genetic counselor for more detailed guidance and family planning support.`
  }
  return `With genotypes ${g1} and ${g2}, there is a ${percentage}% chance your child could have sickle cell disease. It is strongly recommended that you consult a genetic counselor and a healthcare professional to discuss your family planning options.`
}

export function calculateGenotypeRisk(genotype1: GenotypeOption, genotype2: GenotypeOption): GenotypeResult {
  const percentage = RISK_MATRIX[genotype1]?.[genotype2] ?? 0
  const riskLevel = getRiskLevel(percentage)
  const punnettSquare = getPunnettSquare(genotype1, genotype2)
  const offspringRatios = getOffspringRatios(punnettSquare)
  const explanation = getExplanation(genotype1, genotype2, percentage, riskLevel)

  return {
    percentage,
    riskLevel,
    explanation,
    punnettSquare,
    offspringRatios,
  }
}
