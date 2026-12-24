import { LegalPage, legalMetadata } from "@/components/legal-page";

export const metadata = legalMetadata("Buyer and Seller Agreement", "Draft buyer and seller principles for any future DigitalFort marketplace.");

export default function AgreementPage() {
  return (
    <LegalPage
      title="Buyer and Seller Agreement"
      intro="This draft sets out proposed principles for a potential future marketplace relationship. The demonstration site does not currently onboard buyers or sellers, host active listings, process payments, or complete asset transfers. These statements are not an operational agreement."
      sections={[
        { title: "Current demonstration status", paragraphs: ["Every asset example currently shown on DigitalFort is illustrative. Listings are not actual offers, and no buyer can place an order or complete a transaction through the website.", "No authentication, seller onboarding, payment processing, escrow, transfer workflow, or buyer protection program is currently operational."] },
        { title: "Seller responsibilities in a future service", paragraphs: ["Before a marketplace launches, sellers should be required to provide accurate listing information, demonstrate their authority to offer an asset, disclose relevant limitations, and comply with applicable law and third-party platform terms.", "No listing should invite a transfer of an account, license, or other property where the relevant platform prohibits or restricts that transfer."] },
        { title: "Buyer responsibilities in a future service", paragraphs: ["Prospective buyers should conduct independent diligence, confirm the relevant rights and limitations, review the platform’s current requirements, and understand that digital assets may change in value, performance, or availability.", "A marketplace should clearly state what it verifies and what remains the responsibility of each participant. No earnings, monetization, or investment outcome should be promised."] },
        { title: "Ownership, transfer, and risk", paragraphs: ["Any future transfer process would need to define the asset and rights being transferred, required third-party approvals, delivery and acceptance steps, applicable risk allocation, and the consequences if a transfer cannot lawfully or technically be completed.", "No assets, funds, credentials, or account access should be sent to DigitalFort through this informational website."] },
        { title: "Disputes and applicable terms", paragraphs: ["A future service would require final, jurisdiction-appropriate terms covering dispute handling, cancellation or refund eligibility, liability, governing law, and consumer rights. These provisions must be reviewed by qualified counsel before use.", "This draft does not constitute a binding buyer or seller agreement."] },
      ]}
    />
  );
}
