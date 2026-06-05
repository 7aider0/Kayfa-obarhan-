import { activityData_ar } from "@/locales/ar/app.constants";
import { activityData_en } from "@/locales/en/app.constants";
import { activityData_fr } from "@/locales/fr/app.constants";
import type { LanguageCodeType } from "@/shared/types";
import { faCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useTranslation } from "react-i18next";

function ActivityItem({ activity }) {
  return (
    <div className="flex items-start gap-3">
      <FontAwesomeIcon
        icon={faCircle}
        className="text-[9px] mt-2"
        style={{ color: activity.fill }}
      />
      <div className="flex-1">
        <div className="font-medium text-base">{activity.label}</div>
        <div className="text-sm">{activity.content}</div>
      </div>
      <div className="text-gray-500 text-sm">{activity.duration} ago </div>
    </div>
  );
}
export default function LiveActivity() {
  const activityData = [
    {
      id: 1,
      label: "New registration",
      content: "Karim M. — Bac Sciences",
      duration: "2m",
      fill: "#2a9d6f",
    },
    {
      id: 2,
      label: "Exam submitted",
      content: "Pythagorean — score 91%",
      duration: "5m",
      fill: "#7b6fd6",
    },
    {
      id: 3,
      label: "Theorem pending",
      content: "Limits & continuity draft",
      duration: "12m",
      fill: "#3b82f6",
    },
    {
      id: 4,
      label: "Alert resolved",
      content: "CPU load back to 42%",
      duration: "18m",
      fill: "#f59e0b",
    },
  ];
  const { t, i18n } = useTranslation();

  function getLiveActivityData() {
    const currentLanguage = i18n.language as LanguageCodeType;
    switch (currentLanguage) {
      case "ar":
        return activityData_ar;
      case "fr":
        return activityData_fr;
      default:
        return activityData_en;
    }
  }
  return (
    <div className="pt-2">
      <h3 className="flex items-center justify-between">
        <span className="text-xl font-medium">{t("liveActivity")}</span>
        <span
          className="bg-[#E1F5EE] text-[#085041] flex-center py-0.75 px-2.5 border-gray-500/50 rounded-lg text-sm font-semibold"
          dir="ltr"
        >
          <FontAwesomeIcon
            icon={faCircle}
            className="text-[7px] mr-1 text-[#1d9e75] "
          />
          {t("live")}
        </span>
      </h3>
      <div className="mt-4">
        {getLiveActivityData().map((el) => (
          <>
            <ActivityItem activity={el} /> <hr className="mt-2" />
          </>
        ))}
      </div>
    </div>
  );
}
