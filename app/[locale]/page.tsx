import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import {
  HeroSection,
  PartnerBrandsSection,
  CompanyProfileSection,
  LocationSection,
} from "@/sections";

export default function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale(use(params).locale);
  return (
    <div>
      <HeroSection />
      <PartnerBrandsSection />
      <CompanyProfileSection />
      <LocationSection />
    </div>
  );
}
