import React, { useEffect, useState } from "react";
import TopBar from "../components/TopBar";
import KPICard from "../components/KPICard";
import { faBook, faUserGroup } from "@fortawesome/free-solid-svg-icons";
import {
  faCalendarCheck,
  type IconDefinition,
} from "@fortawesome/free-regular-svg-icons";
import { VisitorsChart } from "../components/VisitorsChart";
import { SubjectsPie } from "../components/SubjectsPie";
import RecentStudents from "../components/RecentStudents";
import SubjectProgress from "../components/SubjectProgress";
import LiveActivity from "../components/LiveActivity";
import { useTheoremContext } from "@/app/context/TheoremContext";
import { useThemeContext } from "@/app/context/ThemeContext";
import { useUserContext } from "@/app/context/AuthContext";
import { chartData_fr } from "@/locales/fr/app.constants";
import { useTranslation } from "react-i18next";

export type KPI_Data_Type = {
  icon: IconDefinition;
  primaryColorIcon: string;
  secondaryColorIcon: string;
  KPIValue: string;
  KPITitle: string;
  KPITranslationTitleCode: number;
  progress: string;
  progressColor: string;
  trend: number;
  iconType: "lucide" | "fontAwesome";
};

export default function AdminDashboard() {
  const { theoremsData } = useTheoremContext();
  const { theme } = useThemeContext();
  const [allUsers, setAllUsers] = useState([]);
  const { getAllUsers, isLoading } = useUserContext();
  const {i18n } = useTranslation();
  useEffect(() => {
    async function getUsers() {
      setAllUsers((await getAllUsers()) || []);
    }
    getUsers();
  }, []);
  const getKPI_Data = (): KPI_Data_Type[] => [
    {
      icon: faUserGroup,
      primaryColorIcon: theme === "light" ? "#e1f5ee" : "#1b3328",
      secondaryColorIcon: theme === "light" ? "#0f6e56" : "#4ade80",
      KPIValue: String(allUsers?.length || 0),
      KPITitle: "Total students",
      KPITranslationTitleCode: 0,
      progress: "74",
      progressColor: theme === "light" ? "#1d9e75" : "#34d399",
      trend: +12,
      iconType: "fontAwesome",
    },
    {
      icon: faBook,
      primaryColorIcon: theme === "light" ? "#e1f5ee" : "#2e1a47",
      secondaryColorIcon: theme === "light" ? "#534ab7" : "#a78bfa",
      KPIValue: String(theoremsData.length),
      KPITitle: "Theorems published",
      KPITranslationTitleCode: 1,
      progress: "62",
      progressColor: theme === "light" ? "#7f77dd" : "#a78bfa",
      trend: +5,
      iconType: "fontAwesome",
    },
    {
      icon: faCalendarCheck,
      primaryColorIcon: theme === "light" ? "#e6f1fb" : "#1e2f3f",
      secondaryColorIcon: theme === "light" ? "#2468ab" : "#60a5fa",
      KPIValue: "0",
      KPITitle: "Exams completed",
      KPITranslationTitleCode: 2,
      progress: "83",
      progressColor: theme === "light" ? "#378add" : "#3b82f6",
      trend: +8,
      iconType: "fontAwesome",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-activity-icon lucide-activity"
        >
          <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
        </svg>
      ),
      primaryColorIcon: theme === "light" ? "#faeeda" : "#3a2f1b",
      secondaryColorIcon: theme === "light" ? "#854f0b" : "#fbbf24",
      KPIValue: "72%",
      KPITitle: "Avg. completion rate",
      KPITranslationTitleCode: 3,
      progress: "72",
      progressColor: theme === "light" ? "#ef9f27" : "#f59e0b",
      trend: -3,
      iconType: "lucide",
    },
  ];
  console.log(theoremsData);
  return (
    <div className="flex flex-col flex-1 box-border p-5">
      <TopBar />
      <div className="flex items-center gap-5">
        {getKPI_Data().map((el) => (
          <KPICard kpiData={el} />
        ))}
      </div>
      <div className="flex my-5 mb-2">
        <div className="flex-4 bg-card rounded-lg border border-gray-500/30 h-fit pb-3">
          <VisitorsChart allUsers={allUsers} />
        </div>
        <div className="flex-1 ml-5">
          <SubjectsPie theorems={theoremsData} />
        </div>
      </div>
      <div className="flex my-5">
        <div className="flex-6 bg-card rounded-lg border border-gray-500/30 h-fit p-5 -mt-27">
          <RecentStudents allUsers={allUsers} isLoading={isLoading} />
        </div>
        <div className="flex flex-col gap-5 flex-2">
          <div
            className={`flex-1 ml-5 bg-card rounded-lg border border-gray-500/30 h-fit p-5 ${i18n.language === "ar" && "mr-8"}`}
          >
            <SubjectProgress />
          </div>
          <div
            className={`flex-1 ml-5 bg-card rounded-lg border border-gray-500/30 h-fit p-5 ${i18n.language === "ar" && "mr-8"}`}
          >
            <LiveActivity />
          </div>
        </div>
      </div>
    </div>
  );
}
