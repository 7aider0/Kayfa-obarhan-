import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Label } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { useTranslation } from "react-i18next";
import type { LanguageCodeType } from "@/shared/types";
import {
  chartConfig_ar,
  chartData_ar,
  chartMeta_ar,
} from "@/locales/ar/app.constants";
import {
  chartConfig_fr,
  chartData_fr,
  chartMeta_fr,
} from "@/locales/fr/app.constants";
import {
  chartConfig_en,
  chartData_en,
  chartMeta_en,
} from "@/locales/en/app.constants";
import { getMonthlyUsersData } from "@/shared/utils";

interface VisitorsChartProps {
  allUsers: any[];
}

export function VisitorsChart({ allUsers }: VisitorsChartProps) {
  const { i18n } = useTranslation();

  function getChartData() {
    const currentLanguage = i18n.language as LanguageCodeType;

    if (allUsers?.length < 0) {
      return getMonthlyUsersData(allUsers, currentLanguage);
    }

    switch (currentLanguage) {
      case "ar":
        return chartData_ar;
      case "fr":
        return chartData_fr;
      default:
        return chartData_en;
    }
  }

  function getChartConfig() {
    const currentLanguage = i18n.language as LanguageCodeType;
    switch (currentLanguage) {
      case "ar":
        return chartConfig_ar;
      case "fr":
        return chartConfig_fr;
      default:
        return chartConfig_en;
    }
  }

  function getChartMeta() {
    const currentLanguage = i18n.language as LanguageCodeType;
    switch (currentLanguage) {
      case "ar":
        return chartMeta_ar;
      case "fr":
        return chartMeta_fr;
      default:
        return chartMeta_en;
    }
  }

  return (
    <ChartContainer config={getChartConfig()} className="h-80 w-full mt-8">
      <BarChart
        data={getChartData()}
        margin={{ top: 20, right: 20, left: 20, bottom: 20 }}
      >
        <CartesianGrid vertical={false} />
        <Label
          value={getChartMeta().title}
          position="top"
          style={{ fontSize: 16, fontWeight: "bold" }}
        />
        <XAxis
          dataKey="month"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        >
          <Label
            value={getChartMeta().axeX}
            offset={-5}
            position="insideBottom"
          />
        </XAxis>
        <YAxis tickLine={false} axisLine={false}>
          <Label
            value={getChartMeta().axeY}
            angle={-90}
            position="insideLeft"
            style={{ textAnchor: "middle" }}
          />
        </YAxis>
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
        <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
