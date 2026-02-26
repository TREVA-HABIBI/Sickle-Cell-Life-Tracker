export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Privacy Policy</h1>

      <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
        <div className="flex flex-col gap-6 text-sm text-muted-foreground leading-relaxed">
          <section>
            <h2 className="text-base font-semibold text-foreground mb-2">Introduction</h2>
            <p>
              The Sickle Cell Life Tracker is committed to protecting your privacy. This privacy policy explains how we handle your information when you use our screening tool and educational platform.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-2">Data Collection & Storage</h2>
            <p>
              All data you enter into the Sickle Cell Life Tracker (including screening answers, genotype selections, and community stories) is stored <strong className="text-foreground">locally on your device only</strong> using your browser's local storage. We do not collect, transmit, or store any personal data on any external server.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-2">No Account Required</h2>
            <p>
              You do not need to create an account or provide any identifying information to use this tool. The screening questionnaire and genotype calculator work entirely on your device without any server communication.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-2">Data Sharing</h2>
            <p>
              We do not share, sell, or distribute any user data to third parties. The "Share Result" feature copies a text summary to your clipboard, which you can then choose to share with others at your own discretion.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-2">Community Stories</h2>
            <p>
              Stories submitted to the Community section are stored in your browser's local storage for demonstration purposes. In this prototype version, stories are not shared with other users or stored on any server.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-2">Clearing Your Data</h2>
            <p>
              You can clear all data stored by this tool at any time by clearing your browser's local storage or using the "Start Over" function in the Results page. This will permanently remove all screening results and genotype calculations from your device.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-2">Medical Disclaimer</h2>
            <p>
              This tool is for <strong className="text-foreground">educational and screening purposes only</strong>. It does not provide medical diagnoses, and results should not replace consultation with a qualified healthcare professional. Always seek professional medical advice for any health concerns.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-foreground mb-2">Contact</h2>
            <p>
              If you have questions about this privacy policy or the Sickle Cell Life Tracker project, please contact us through Uganda Christian University, Department of Computer Science & Information Technology.
            </p>
          </section>

          <p className="text-xs text-muted-foreground border-t border-border pt-4">
            Last updated: March 2026 | Sickle Cell Life Tracker - UCU Student Project for NCHE Exhibition 2026
          </p>
        </div>
      </div>
    </div>
  )
}
