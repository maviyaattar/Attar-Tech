import React from "react";
import { COMPANY_INFO } from "@/data/companyData";

interface JsonLdProps {
  type?: "Organization" | "LocalBusiness" | "Service" | "BreadcrumbList" | "WebSite";
  data?: Record<string, any>;
}

export const JsonLd: React.FC<JsonLdProps> = ({ type = "Organization", data }) => {
  let schema: Record<string, any> = {};

  if (type === "Organization" || type === "LocalBusiness") {
    schema = {
      "@context": "https://schema.org",
      "@type": type === "LocalBusiness" ? "ProfessionalService" : "Organization",
      name: COMPANY_INFO.name,
      alternateName: COMPANY_INFO.shortName,
      url: COMPANY_INFO.domain,
      logo: `${COMPANY_INFO.domain}/favicon.svg`,
      description: COMPANY_INFO.heroSubheading,
      email: COMPANY_INFO.email,
      telephone: COMPANY_INFO.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: COMPANY_INFO.location.city,
        addressRegion: COMPANY_INFO.location.state,
        addressCountry: COMPANY_INFO.location.country,
      },
      founder: {
        "@type": "Person",
        name: COMPANY_INFO.founder,
      },
      sameAs: [
        COMPANY_INFO.socials.github,
        COMPANY_INFO.socials.linkedin,
        COMPANY_INFO.socials.twitter,
      ],
      ...data,
    };
  } else if (type === "WebSite") {
    schema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: COMPANY_INFO.name,
      url: COMPANY_INFO.domain,
      potentialAction: {
        "@type": "SearchAction",
        target: `${COMPANY_INFO.domain}/templates?search={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
      ...data,
    };
  } else {
    schema = {
      "@context": "https://schema.org",
      "@type": type,
      ...data,
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};
