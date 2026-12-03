import { MetadataRoute } from "next";
import { COMPANY_INFO } from "@/data/companyData";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/templates/*/preview"],
      },
      {
        userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot", "Google-Extended"],
        allow: "/",
        disallow: ["/templates/*/preview"],
      },
    ],
    sitemap: `${COMPANY_INFO.domain}/sitemap.xml`,
  };
}
