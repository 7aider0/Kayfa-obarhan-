import type { TheoremType } from "@/features/user/types";
import { subjectProgressData_ar } from "@/locales/ar/app.constants";
import { subjectProgressData_en } from "@/locales/en/app.constants";
import { subjectProgressData_fr } from "@/locales/fr/app.constants";
import type { LanguageCodeType } from "@/shared/types";
import { useTranslation } from "react-i18next";

export default function SubjectProgress() {
  const { t, i18n } = useTranslation();

  function getSubjectProgressData() {
    const currentLanguage = i18n.language as LanguageCodeType;
    switch (currentLanguage) {
      case "ar":
        return subjectProgressData_ar;
      case "fr":
        return subjectProgressData_fr;
      default:
        return subjectProgressData_en;
    }
  }
  return (
    <div className={`${i18n.language === "ar" && "mr-8"}`}>
      <h3 className="flex items-center justify-between text-xl font-medium mb-5">
        {t("subjectProgress")}
      </h3>
      <div>
        {getSubjectProgressData().map((el) => (
          <div key={el.subject} className="my-2">
            <div className="flex items-center justify-between font-medium text-muted-foreground text-base mb-1">
              <span>{el.subject}</span>
              <span>{el.value}%</span>
            </div>
            <div className="relative w-full h-3 rounded-full bg-[#dde8fd] overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${el.value}%`,
                  backgroundColor: el.fill,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
