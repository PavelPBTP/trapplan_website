import type { Locale } from "@/lib/i18n";
import { PARTNER_COPY } from "@/lib/copy/partner";

export default function StructuredData({ locale }: { locale: Locale }) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "TrapPlan",
    url: "https://www.trapplan.com",
    logo: "https://www.trapplan.com/images/logo.png",
    description:
      PARTNER_COPY[locale].meta.description,
    email: "pb@trapplan.com",
    foundingDate: "2020",
    sameAs: [
      "https://www.linkedin.com/company/trapplan",
      "https://twitter.com/trapplan",
    ],
    address: {
      "@type": "PostalAddress",
    },
    areaServed: "Worldwide",
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "TrapPlan",
    url: "https://www.trapplan.com",
    description:
      PARTNER_COPY[locale].meta.description,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://www.trapplan.com/blog?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
