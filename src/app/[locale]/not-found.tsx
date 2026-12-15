import { SectionHeader } from "@/components/ui/primitives";
import { useTranslations } from "next-intl";

export default function NotFound() {
  const t = useTranslations("NotFound");
  return (
    <main className="mx-auto flex min-h-[70dvh] w-full max-w-4xl flex-col items-center justify-center gap-3 border-x border-border px-5 text-center">
      <SectionHeader as="h1" eyebrow="404" title={t("title")} className="mb-0 items-center" />
      <p className="text-muted-foreground">{t("description")}</p>
    </main>
  );
}
