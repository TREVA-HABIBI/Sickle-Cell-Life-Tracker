"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const FAQ_ITEMS = [
  {
    q: "What is sickle cell disease?",
    a: "Sickle cell disease (SCD) is a group of inherited blood disorders where red blood cells become sickle-shaped, causing pain, anemia, and other serious health problems. It is one of the most common genetic conditions in Uganda and sub-Saharan Africa.",
  },
  {
    q: "What does it mean to be a carrier (AS)?",
    a: "Being a carrier (AS genotype) means you have one normal hemoglobin gene (A) and one sickle cell gene (S). Carriers usually do not have symptoms, but can pass the sickle cell gene to their children. If both parents are carriers, there is a 25% chance their child will have sickle cell disease.",
  },
  {
    q: "Is this tool a medical diagnosis?",
    a: "No. This tool provides a preliminary risk screening based on your answers. It is an educational tool designed to help you understand your potential risk and encourage professional testing. Always consult a healthcare professional for a proper diagnosis.",
  },
  {
    q: "How accurate is the genotype calculator?",
    a: "The genotype risk calculator uses established Mendelian genetics to calculate the probability of offspring genotypes. The percentages shown are mathematically accurate based on the genotypes entered. However, actual outcomes may vary, and genetic counseling is recommended.",
  },
  {
    q: "Where can I get tested in Uganda?",
    a: "You can get a hemoglobin electrophoresis test at major hospitals across Uganda including Mulago National Referral Hospital, Lacor Hospital in Gulu, and many regional referral hospitals. Check our Find Testing Centers page for a complete list.",
  },
  {
    q: "Is my data safe?",
    a: "Yes. All your screening data is stored locally on your device only. No information is sent to any server. You can clear your data at any time by clearing your browser storage.",
  },
  {
    q: "Can sickle cell disease be cured?",
    a: "While bone marrow transplant can cure SCD in some cases, it is not widely available. However, with early diagnosis and proper management, people with SCD can live longer, healthier lives. Hydroxyurea medication, regular health check-ups, and proper nutrition all help manage the condition.",
  },
]

export function HowItWorksFaq() {
  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
      <Accordion type="single" collapsible className="w-full">
        {FAQ_ITEMS.map((item, i) => (
          <AccordionItem key={i} value={`faq-${i}`}>
            <AccordionTrigger className="text-left text-foreground">{item.q}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
