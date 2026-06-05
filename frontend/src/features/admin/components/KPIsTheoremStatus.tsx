import { useTheoremContext } from "@/app/context/TheoremContext";

import { getStatsStatus } from "../services";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLeanpub,
  type IconDefinition,
} from "@fortawesome/free-brands-svg-icons";
import { faCircleCheck, faClock } from "@fortawesome/free-regular-svg-icons";
import { faBoxArchive } from "@fortawesome/free-solid-svg-icons";
import { useThemeContext } from "@/app/context/ThemeContext";
import { getStatusColors } from "@/shared/constants";

function KPICard({
  icon,
  KPI,
  labell,
  iconColor,
  bgColor,
}: {
  icon: IconDefinition;
  KPI: number;
  labell: string;
  iconColor: string;
  bgColor: string;
}) {
  return (
    <div className="bg-card p-5  flex-1 rounded-lg shadow-sm shadow-gray-500-20">
      <div className="flex items-center gap-5">
        <span
          className="p-3 rounded-lg"
          style={{
            backgroundColor: bgColor,
            color: iconColor,
          }}
        >
          <FontAwesomeIcon icon={icon} className="text-2xl" />
        </span>
        <div>
          <div className="text-2xl font-semibold">{KPI}</div>
          <p className="font-medium text-gray-500/80">{labell} </p>
        </div>
      </div>
    </div>
  );
}
export default function KPIsTheoremStatus() {
  const { theoremsData } = useTheoremContext();
  const stats = getStatsStatus(theoremsData);
  const { theme } = useThemeContext();
  const statusColors = getStatusColors(theme);
  return (
    <div className="flex items-center justify-between gap-7 mb-5">
      {" "}
      <KPICard
        labell="Total Theorems"
        KPI={stats.total}
        icon={faLeanpub}
        iconColor={theme === "light" ? "#0284C7" : "#38BDF8"}
        bgColor={theme === "light" ? "#E0F2FE" : "#1E3A4A"}
      />
      <KPICard
        labell="Published"
        KPI={stats.published}
        icon={faCircleCheck}
        iconColor={statusColors.Published.text}
        bgColor={statusColors.Published.bg}
      />
      <KPICard
        labell="Drafts"
        KPI={stats.drafts}
        icon={faClock}
        iconColor={statusColors.Draft.text}
        bgColor={statusColors.Draft.bg}
      />
      <KPICard
        labell="Archived"
        KPI={stats.archived}
        icon={faBoxArchive}
        iconColor={statusColors.Archived.text}
        bgColor={statusColors.Archived.bg}
      />
    </div>
  );
}
