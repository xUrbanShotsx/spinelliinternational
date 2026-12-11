import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = { title: "Privacy & Terms | Spinelli International" };

const sections: { id: string; title: string; body: React.ReactNode }[] = [
  { id: "about", title: "1. About this page", body: (
    <>
      <p>This page explains how Spinelli International (&ldquo;Spinelli&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), a business based in New South Wales, Australia, collects and handles personal information, and the terms on which you may use this website. By using this website or submitting an enquiry you agree to these terms.</p>
      <p>We handle personal information in line with the Privacy Act 1988 (Cth) and the Australian Privacy Principles.</p>
    </>) },
  { id: "collect", title: "2. Information we collect", body: (
    <>
      <p>We collect the information you give us when you fill in a form, subscribe to our newsletter, register interest in a project, or contact us. This may include:</p>
      <ul>
        <li>your name, email address and phone number;</li>
        <li>your property interests, budget, preferred locations and timeframe;</li>
        <li>the contents of any message you send us;</li>
        <li>technical information such as your browser type, device and the pages you visit, collected through cookies and similar technologies.</li>
      </ul>
    </>) },
  { id: "use", title: "3. How we use your information", body: (
    <>
      <p>We use your information to respond to your enquiries, to match you with international projects and our development partners, to arrange inspections or consultations, to send you listings, news and marketing you have asked for, to run and improve our website, and to meet our legal obligations.</p>
      <p>You can opt out of marketing at any time by using the unsubscribe link in our emails or by contacting us.</p>
    </>) },
  { id: "crm", title: "4. Our CRM provider (Zenu)", body: (
    <>
      <p>We use Zenu, a customer relationship management (CRM) platform, to store and manage enquiries, contact details and communications. When you submit a form on this website or otherwise contact us, your information may be recorded in our Zenu account so that our team can follow up with you.</p>
      <p>Zenu acts as a service provider to us. We only share information with it for the purpose of managing our client relationships, and we expect it to protect that information in line with applicable privacy laws. Information held in Zenu is also subject to Zenu&apos;s own privacy practices.</p>
    </>) },
  { id: "partners", title: "5. Developer partners and referrals", body: (
    <>
      <p>Spinelli International partners with developers, currently including DAMAC, and introduces buyers to their projects through a referral program. If you register interest in a project, we may share your name, contact details and enquiry with the relevant developer or its sales team so they can provide you with information and progress your enquiry.</p>
      <p>Developers handle your information under their own privacy policies, which will apply once your details are passed on. This may involve disclosure to recipients located outside Australia, including in the United Arab Emirates and other countries where the project is located. By submitting an enquiry about an international project you consent to this disclosure.</p>
    </>) },
  { id: "disclosure", title: "6. Who else we share information with", body: (
    <p>We may also share information with professional advisers, IT and marketing service providers, and as required by law or by a regulator. We do not sell your personal information.</p>
  ) },
  { id: "cookies", title: "7. Cookies and analytics", body: (
    <p>This website may use cookies and similar technologies to remember your preferences (for example, whether you have dismissed our newsletter prompt), to understand how the site is used and to measure the effectiveness of our marketing. You can control cookies through your browser settings, although some features may not work as intended if you disable them.</p>
  ) },
  { id: "security", title: "8. Security and retention", body: (
    <p>We take reasonable steps to protect personal information from misuse, loss and unauthorised access. We keep information only for as long as we need it for the purposes described above or as the law requires, after which we take reasonable steps to delete or de-identify it. No method of transmission over the internet is completely secure.</p>
  ) },
  { id: "access", title: "9. Access, correction and complaints", body: (
    <>
      <p>You may ask to access or correct the personal information we hold about you, or ask us to delete it, by contacting us through our <Link href="/contact">contact page</Link>. We will respond within a reasonable time.</p>
      <p>If you have a complaint about how we have handled your information, please contact us first. If you are not satisfied with our response, you can contact the Office of the Australian Information Commissioner (oaic.gov.au).</p>
    </>) },
  { id: "terms", title: "10. Website terms of use", body: (
    <>
      <p>All content on this website, including text, images, logos and design, is owned by or licensed to Spinelli and may not be copied, reproduced or republished without our written permission. You may use the website for your own personal, non-commercial purposes only and must not misuse it, interfere with its operation or attempt to gain unauthorised access.</p>
    </>) },
  { id: "disclaimer", title: "11. Disclaimer", body: (
    <>
      <p>Information on this website, including property details, prices, floor areas, images, completion dates and artist impressions, is provided by us and by third-party developers for general information only. It is believed to be accurate but is not guaranteed and may change without notice. Images and renders are indicative and may differ from the finished product.</p>
      <p>Nothing on this website is financial, legal, tax or investment advice, and it does not take into account your personal circumstances. Purchasing property overseas carries risks, including currency movements, changes in local law and taxation, foreign investment and ownership restrictions, and delays in construction or completion. You should obtain independent legal, financial and tax advice, in Australia and in the relevant country, before making any decision.</p>
      <p>To the extent permitted by law, Spinelli excludes liability for any loss or damage arising from your use of, or reliance on, this website. Links to third-party websites are provided for convenience and we are not responsible for their content.</p>
    </>) },
  { id: "changes", title: "12. Changes and governing law", body: (
    <p>We may update this page from time to time, and the version published here applies from the date shown below. These terms are governed by the laws of New South Wales, Australia, and you submit to the non-exclusive jurisdiction of its courts.</p>
  ) },
];

export default function PrivacyTerms() {
  return (
    <>
      <Breadcrumbs trail={[["Privacy & Terms"]]} />
      <div className="wrap pb-[120px] pt-[60px]">
        <h1 className="h-display mb-4">Privacy &amp; Terms.</h1>
        <p className="mb-14 text-[11px] uppercase tracking-[1.1px] text-mute">Last updated December 2026</p>
        <div className="grid gap-14 lg:grid-cols-[280px_1fr] lg:gap-[120px]">
          <nav className="lg:sticky lg:top-24 lg:h-fit">
            <ul className="space-y-2">
              {sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className="label !text-[10px] hover:text-mute">{s.title}</a></li>)}
            </ul>
          </nav>
          <div className="max-w-[720px] space-y-12">
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-24 [&_a]:underline [&_li]:ml-5 [&_li]:list-disc [&_p+p]:mt-4 [&_p+ul]:mt-4 [&_ul]:space-y-1">
                <h2 className="mb-4 text-[18px] font-medium leading-[26px]">{s.title}</h2>
                <div className="text-[14px] leading-[24px] text-ink/85">{s.body}</div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
