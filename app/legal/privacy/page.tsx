import { LegalPage, legalMetadata } from "@/components/legal-page";

export const metadata = legalMetadata("Privacy Policy", "Draft privacy information for visitors to the DigitalFort website.");

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This draft notice explains intended privacy principles for the DigitalFort website. It must be replaced or confirmed with accurate operational, jurisdiction-specific information before launch. This site does not currently operate a contact form backend or user account system."
      sections={[
        { title: "Information you provide", paragraphs: ["The contact form displayed on this website is a presentation-only preview. It is not connected to a backend and does not transmit or store the name, email address, category, or message entered into it.", "Do not include sensitive personal information in the demonstration form. If a working contact channel is introduced, this notice should explain the information collected and the purposes for which it is used."] },
        { title: "Technical information", paragraphs: ["The hosting provider or infrastructure may process technical information such as request metadata to deliver and protect the website. The actual data, retention periods, and applicable service providers must be confirmed before this notice is published as a binding privacy disclosure.", "The site does not currently describe or claim the use of analytics, advertising cookies, or authentication. Any future such technologies should be disclosed accurately with required choices and controls."] },
        { title: "Use, sharing, and retention", paragraphs: ["A final privacy notice should describe the purposes and legal bases for processing, the categories of recipients, retention periods, and whether information is transferred internationally. Those operational details must be verified before launch.", "DigitalFort should only collect information that is needed, protect it with appropriate safeguards, and retain it only as long as justified by its purpose and applicable law."] },
        { title: "Your rights", paragraphs: ["Depending on your location and circumstances, you may have rights to access, correct, delete, restrict, object to, or receive a copy of personal information. The process, applicable exceptions, and contact details must be completed for each relevant jurisdiction before the site is used to collect personal data."] },
        { title: "Children and updates", paragraphs: ["This website is intended for a general audience and is not designed to solicit information from children. A final policy should specify an appropriate minimum age and jurisdiction-specific obligations.", "This draft may be updated as the website’s services, technology, or legal obligations develop."] },
      ]}
    />
  );
}
