import { LegalPage, legalMetadata } from "@/components/legal-page";

export const metadata = legalMetadata("Terms and Conditions", "Draft terms and conditions for the DigitalFort website and its informational services.");

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms and Conditions"
      intro="These draft terms describe a proposed framework for accessing the DigitalFort website. They are not final contractual terms. No marketplace purchase, sale, payment, escrow, or account-transfer service is currently offered through this website."
      sections={[
        { title: "Website use", paragraphs: ["You may use this website for lawful, personal, or business informational purposes. You agree not to misuse the site, interfere with its operation, attempt unauthorized access, or use it in a manner that violates applicable law.", "The website and its content are provided for general information. Access may change or be interrupted, and we make no guarantee that every page or feature will always be available."] },
        { title: "Demonstration marketplace", paragraphs: ["All marketplace listings are fictional demonstrations created to illustrate a possible future interface. They are not live listings, offers to sell, representations of actual assets, or invitations to purchase.", "There are no operational marketplace transactions, payment processing, escrow arrangements, authentication, or asset transfers on this website. Do not send payment or sensitive information in reliance on a demonstration listing."] },
        { title: "Third-party platforms and assets", paragraphs: ["Any future service concerning a third-party digital platform would be subject to that platform’s applicable rules, permissions, and policies. DigitalFort does not advertise or facilitate account transfers prohibited by a platform.", "No earnings, monetization, investment returns, asset performance, or uninterrupted access are promised. Any future opportunity would require independent diligence and written terms."] },
        { title: "Intellectual property", paragraphs: ["The DigitalFort name, original site design, and original website content are protected to the extent provided by applicable law. Nothing on this website grants a license to third-party marks or content."] },
        { title: "Disclaimers and limitation", paragraphs: ["To the extent permitted by applicable law, the website is provided on an informational basis without warranties regarding its availability, completeness, accuracy, or suitability for a particular purpose.", "Any limitation of liability and consumer rights language must be reviewed and tailored by qualified counsel for the jurisdictions in which DigitalFort operates. Nothing in these draft terms is intended to exclude a right that cannot lawfully be excluded."] },
        { title: "Changes and contact", paragraphs: ["These proposed terms may be revised before the launch of any operational product. For questions about the website, please use the contact page. The contact form is a non-functional preview and does not currently transmit messages."] },
      ]}
    />
  );
}
