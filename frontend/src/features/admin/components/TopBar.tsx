import { faCircle } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { useTranslation } from "react-i18next";

export default function TopBar() {
  const { t } = useTranslation();
  return (
    <div className="py-2 px-4 text-base border border-gray-500/40 mb-5 flex items-center justify-between font-medium rounded-lg h-fit box-border bg-card">
      <div>
        <div className="font-semibold text-lg">{t("adminDashboard")}</div>
        <div className="font-normal text-sm">{t("platformOverview")} </div>
      </div>
      <div className="flex items-center gap-3">
        <span
          className="bg-[#E1F5EE] text-[#085041] flex-center py-0.75 px-2.5 border-gray-500/50 rounded-lg text-sm font-semibold"
          dir="ltr"
        >
          <FontAwesomeIcon
            icon={faCircle}
            className="text-[7px] mr-1 text-[#1d9e75] "
          />
          {t("onlineUsers")}
        </span>
        <span className="text-gray-500 flex-center py-0.75 px-2.5 border-gray-500/50 rounded-lg text-sm">
          {t("date")}
        </span>
        <button
          className="border px-5 py-2 border-gray-500/60 rounded-lg cursor-pointer font-semibold"
          onClick={() => window.print()}
        >
          {t("exportReport")}
        </button>
      </div>
    </div>
  );
}
