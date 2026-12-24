import { LegalPage, legalMetadata } from "@/components/legal-page";

export const metadata = legalMetadata("Refund and Dispute Policy", "Draft refund and dispute information for a future DigitalFort marketplace.");

export default function RefundsPage() {
  return (
    <LegalPage
      title="Refund and Dispute Policy"
      intro="This draft outlines principles for a potential future marketplace refund and dispute process. No transactions or payments are currently available on DigitalFort, and this draft does not create an operational refund or dispute service."
      sections={[
        { title: "Current website status", paragraphs: ["Listings on this website are illustrative demonstrations only. There is no checkout, payment gateway, escrow, order system, or completed marketplace transaction. Consequently, no purchase can currently be made through this website.", "DigitalFort does not claim to hold funds, act as an escrow provider, or operate a transaction dispute process."] },
        { title: "Future eligibility and disclosures", paragraphs: ["Before any marketplace launches, final terms must clearly explain which transactions are eligible for cancellation, return, or refund; applicable deadlines; required evidence; and any exclusions permitted by law.", "The applicable seller terms, asset characteristics, third-party platform rules, consumer-protection requirements, and the nature of the transaction may affect available remedies."] },
        { title: "Raising a concern", paragraphs: ["A future operational policy should provide an accessible, verified contact channel, a description of the information needed to review a dispute, expected review timelines, and any escalation options.", "The contact form currently shown on the site is not functional and cannot receive, investigate, or resolve a complaint."] },
        { title: "Mandatory rights", paragraphs: ["Nothing in this draft is intended to remove rights or remedies that cannot be excluded under applicable law. Local legal requirements and payment-provider rules must be reviewed before any paid service is offered."] },
      ]}
    />
  );
}
