import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import { useTranslations } from "next-intl";
import ComingSoon from "@/components/ComingSoon";

export default function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  setRequestLocale(use(params).locale);
  const t = useTranslations("Privacy");

  return (
    <ComingSoon
      title={t("title")}
      description={t("description")}
      icon="shield"
    />
  );
}
