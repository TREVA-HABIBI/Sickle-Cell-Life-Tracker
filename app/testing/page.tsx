import { MapPin, Phone, Clock, TestTube } from "lucide-react"

const TESTING_CENTERS = [
  {
    name: "Mulago National Referral Hospital",
    location: "Kampala, Central Region",
    phone: "+256-414-554-001",
    services: "Hemoglobin Electrophoresis, CBC, Sickle Cell Solubility Test",
    hours: "Mon-Fri: 8:00 AM - 5:00 PM",
  },
  {
    name: "Lacor Hospital",
    location: "Gulu, Northern Region",
    phone: "+256-471-432-222",
    services: "Hemoglobin Electrophoresis, Genetic Counseling",
    hours: "Mon-Sat: 8:00 AM - 4:00 PM",
  },
  {
    name: "Uganda Sickle Cell Rescue Foundation (USCRF)",
    location: "Kampala",
    phone: "+256-782-100-200",
    services: "Screening, Counseling, Advocacy, Support Groups",
    hours: "Mon-Fri: 9:00 AM - 5:00 PM",
  },
  {
    name: "Jinja Regional Referral Hospital",
    location: "Jinja, Eastern Region",
    phone: "+256-434-120-050",
    services: "Hemoglobin Electrophoresis, Blood Tests",
    hours: "Mon-Fri: 8:00 AM - 4:30 PM",
  },
  {
    name: "Mbarara Regional Referral Hospital",
    location: "Mbarara, Western Region",
    phone: "+256-485-421-368",
    services: "Hemoglobin Electrophoresis, Pediatric Sickle Cell Clinic",
    hours: "Mon-Fri: 8:00 AM - 5:00 PM",
  },
  {
    name: "Soroti Regional Referral Hospital",
    location: "Soroti, Eastern Region",
    phone: "+256-454-461-001",
    services: "Blood Tests, Basic Sickle Cell Screening",
    hours: "Mon-Fri: 8:00 AM - 4:00 PM",
  },
  {
    name: "Lira Regional Referral Hospital",
    location: "Lira, Northern Region",
    phone: "+256-473-460-003",
    services: "Hemoglobin Electrophoresis, Counseling",
    hours: "Mon-Fri: 8:00 AM - 4:30 PM",
  },
  {
    name: "MBN Clinical Laboratories",
    location: "Kampala (Multiple Branches)",
    phone: "+256-312-260-332",
    services: "Hemoglobin Electrophoresis, HPLC, Genetic Testing",
    hours: "Mon-Sat: 7:00 AM - 6:00 PM",
  },
]

const HELPLINES = [
  { name: "Uganda Sickle Cell Rescue Foundation", number: "+256-782-100-200" },
  { name: "Ministry of Health Helpline", number: "0800-100-066" },
  { name: "Mulago Sickle Cell Clinic", number: "+256-414-554-001" },
]

export default function TestingPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="text-center mb-10">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
          Find Testing & Help
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
          Locate certified sickle cell testing facilities across Uganda and access helpline numbers for guidance and support.
        </p>
      </div>

      {/* What to request */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 mb-8">
        <div className="flex items-start gap-4">
          <TestTube className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-foreground mb-2">What Test Should I Request?</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-3">
              Ask for a <strong className="text-foreground">Hemoglobin Electrophoresis</strong> test. This is the gold standard for determining your genotype (AA, AS, SS, AC, SC). A simple blood sample is taken and results are usually available within 1-3 days. The test typically costs between 15,000 - 50,000 UGX depending on the facility.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              You can also request a <strong className="text-foreground">Sickle Cell Solubility Test</strong> (Sickling Test) for a quicker preliminary result, though electrophoresis is more accurate.
            </p>
          </div>
        </div>
      </div>

      {/* Testing Centers */}
      <h2 className="text-xl font-bold text-foreground mb-4">Testing Centers</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        {TESTING_CENTERS.map((center) => (
          <div key={center.name} className="bg-card rounded-xl border border-border p-5 shadow-sm">
            <h3 className="font-semibold text-foreground mb-3">{center.name}</h3>
            <div className="flex flex-col gap-2">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">{center.location}</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">{center.phone}</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">{center.hours}</span>
              </div>
              <div className="flex items-start gap-2">
                <TestTube className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground">{center.services}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Helplines */}
      <h2 className="text-xl font-bold text-foreground mb-4">Helpline Numbers</h2>
      <div className="flex flex-col gap-3 mb-8">
        {HELPLINES.map((line) => (
          <div key={line.name} className="bg-card rounded-xl border border-border p-5 shadow-sm flex items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-foreground text-sm">{line.name}</h3>
              <p className="text-sm text-primary font-medium">{line.number}</p>
            </div>
            <a
              href={`tel:${line.number}`}
              className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity flex-shrink-0"
            >
              Call
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}
