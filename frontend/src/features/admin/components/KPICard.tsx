import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { KPI_Data_Type } from "../pages/AdminDashboard";
import { useTranslation } from "react-i18next";
import { useThemeContext } from "@/app/context/ThemeContext";

export default function KPICard({ kpiData }: { kpiData: KPI_Data_Type }) {
  const { t } = useTranslation();
  const kpiTiltle = t("KPITitle", { returnObjects: true });
  const { theme } = useThemeContext();
  return (
    <div className="border border-gray-500/40 p-5 max-w-65 w-full bg-card rounded-lg">
      <div className="flex items-start justify-between">
        <span
          className={`p-3 flex-center rounded-lg`}
          style={{
            backgroundColor: kpiData.primaryColorIcon,
            color: kpiData.secondaryColorIcon,
          }}
        >
          {kpiData.iconType === "fontAwesome" ? (
            <FontAwesomeIcon icon={kpiData.icon} className="text-base" />
          ) : (
            <>{kpiData.icon}</>
          )}
        </span>
        <span
          className="text-sm font-medium px-2 py-0.5 rounded-md"
          style={{
            backgroundColor:
              kpiData.trend < 0
                ? theme === "light"
                  ? "#fcebeb"
                  : "#2a1515"
                : theme === "light"
                  ? "#eaf3de"
                  : "#2a3a1f",
            color:
              kpiData.trend < 0
                ? theme === "light"
                  ? "#b45353"
                  : "#f87171"
                : theme === "light"
                  ? "#3b6d11"
                  : "#a3e635",
          }}
        >
          {kpiData.trend > 0 && "+"}
          {kpiData.trend} %
        </span>
      </div>
      <div className="my-2">
        <h1 className="text-4xl font-medium">{kpiData.KPIValue}</h1>
        <p className="font-medium text-gray-500">
          {kpiTiltle[kpiData.KPITranslationTitleCode]}
        </p>
      </div>
      <hr className="border rounded-lg" />
      <div className="flex items-center justify-between gap-3 mt-2">
        <div className="relative w-[40%] h-1.25 my-2 rounded-full bg-[#dde8fd] overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${kpiData.progress}%`,
              backgroundColor: kpiData.progressColor,
            }}
          />
        </div>
        <span className="text-gray-500 font-medium">
          {kpiData.progress}% {t("ofTarget")}
        </span>
      </div>
    </div>
  );
}
