import { useTranslation } from "react-i18next";
import type { LanguageCodeType } from "../types";
import { aboutApp_ar } from "@/locales/ar/app.constants";
import { aboutApp_fr } from "@/locales/fr/app.constants";
import { aboutApp_en } from "@/locales/en/app.constants";

export default function AboutUsSection() {
  const { i18n } = useTranslation();
  function getAboutApp() {
    const currentLanguage = i18n.language as LanguageCodeType;
    switch (currentLanguage) {
      case "ar":
        return aboutApp_ar;
      case "fr":
        return aboutApp_fr;
      default:
        return aboutApp_en;
    }
  }
  return (
    <section className="container p-2 py-5 sm:p-10 bg-red-300/20 rounded-xl shadow-lg shadow-red-300/30">
      <div className="flex items-center gap-12 flex-center max-lg:flex-col">
        {" "}
        <video
          width="300"
          height="200"
          controls
          autoPlay
          muted
          className="rounded-md max-lg:max-h-100 max-sm:h-50!"
        >
          <source src="/public/assets/videos/aboutUs.mp4" type="video/mp4" />
        </video>
        <div className="leading-7 lg:max-w-1/2 lg:w-full text-center ">
          <h2 className="h2-bold mb-5 max-sm:text-xl!">
            {getAboutApp().title}
          </h2>
          <div className="font-medium max-sm:text-sm">
            {getAboutApp().description}
          </div>
          <div className="max-sm:text-sm">{getAboutApp().features}</div>
        </div>
      </div>
    </section>
  );
}
