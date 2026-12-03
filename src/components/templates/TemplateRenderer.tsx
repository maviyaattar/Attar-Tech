"use client";

import React from "react";
import { AiSaasDemo } from "./demos/AiSaasDemo";
import { SoftwareCompanyDemo } from "./demos/SoftwareCompanyDemo";
import { StartupDemo } from "./demos/StartupDemo";
import { DigitalAgencyDemo } from "./demos/DigitalAgencyDemo";
import { EcommerceStoreDemo } from "./demos/EcommerceStoreDemo";
import { RestaurantDemo } from "./demos/RestaurantDemo";
import { PortfolioDemo } from "./demos/PortfolioDemo";
import { SaasDashboardDemo } from "./demos/SaasDashboardDemo";
import { AutomationAgencyDemo } from "./demos/AutomationAgencyDemo";
import { TechStartupDemo } from "./demos/TechStartupDemo";

interface TemplateRendererProps {
  slug: string;
}

export const TemplateRenderer: React.FC<TemplateRendererProps> = ({ slug }) => {
  switch (slug) {
    case "ai-saas":
      return <AiSaasDemo />;
    case "software-company":
      return <SoftwareCompanyDemo />;
    case "startup":
      return <StartupDemo />;
    case "digital-agency":
      return <DigitalAgencyDemo />;
    case "ecommerce-store":
      return <EcommerceStoreDemo />;
    case "restaurant":
      return <RestaurantDemo />;
    case "portfolio":
      return <PortfolioDemo />;
    case "saas-dashboard":
      return <SaasDashboardDemo />;
    case "automation-agency":
      return <AutomationAgencyDemo />;
    case "tech-startup":
      return <TechStartupDemo />;
    default:
      return <AiSaasDemo />;
  }
};
