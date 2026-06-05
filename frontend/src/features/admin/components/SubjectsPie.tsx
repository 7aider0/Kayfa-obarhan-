"use client";

import { Pie, PieChart, Cell } from "recharts";
import { useState } from "react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import {
  ChartContainer,
  ChartTooltip,
  type ChartConfig,
} from "@/components/ui/chart";
import { useTranslation } from "react-i18next";
import type { CategoryTheorem, TheoremType } from "@/features/user/types";

const chartConfig = {
  value: {
    label: "Subjects",
  },
} satisfies ChartConfig;

function CustomTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;

  const data = payload[0].payload;

  return (
    <div className="rounded-xl border bg-card px-3 py-2 shadow-md transition-all duration-200">
      <div className="flex items-center gap-2">
        <div
          className="h-2.5 w-2.5 rounded-sm"
          style={{ backgroundColor: data.fill }}
        />
        <span className="text-xs text-muted-foreground">{data.subject}</span>
      </div>

      <div className="mt-1 text-sm font-semibold">{data.value}%</div>
    </div>
  );
}

export function SubjectsPie({ theorems }: { theorems: TheoremType[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { t, i18n } = useTranslation();

  function getPieData() {
    /*const currentLanguage = i18n.language as LanguageCodeType;
    switch (currentLanguage) {
      case "ar":
        return PieData_ar;
      case "fr":
        return PieData_fr;
      default:
        return PieData_en;
    }
    */
    const categories: {
      subject: CategoryTheorem | "Others";
      value: number;
      fill: string;
    }[] = [
      { subject: "Algèbre", value: 0, fill: "#7b6fd6" },
      { subject: "Géométrie", value: 0, fill: "#2a9d6f" },
      { subject: "Arithmétique", value: 0, fill: "#3b82f6" },
      { subject: "Analyse", value: 0, fill: "#f59e0b" },
      { subject: "Others", value: 0, fill: "#d6d3d1" },
    ];
    console.log(theorems);
    theorems.map((el) => {
      const categoryIndex = categories.findIndex(
        (c) => c.subject === el.category,
      );
      if (categoryIndex >= 0) {
        categories[categoryIndex].value += 1;
      } else {
        const othersIndex = categories.findIndex((c) => c.subject === "Others");
        categories[othersIndex].value += 1;
      }
    });
    return categories.map((el) => ({
      ...el,
      value: Math.round((el.value / theorems.length) * 100),
    }));
  }
  return (
    <Card
      className={`rounded-2xl border bg-card shadow-sm ${i18n.language === "ar" && "mr-8"}`}
    >
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium">{t("pieTitle")}</CardTitle>
      </CardHeader>

      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[220px]"
        >
          <PieChart>
            <ChartTooltip content={<CustomTooltip />} />

            <Pie
              data={getPieData()}
              dataKey="value"
              nameKey="subject"
              innerRadius={70}
              outerRadius={100}
              stroke="none"
              animationDuration={300}
              animationEasing="ease-out"
              onMouseEnter={(_, index) => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              {getPieData().map((entry, index) => {
                const isActive = index === activeIndex;

                return (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.fill}
                    style={{
                      opacity: activeIndex === null || isActive ? 1 : 0.4,
                      transition: "opacity 0.3s ease",
                    }}
                    outerRadius={isActive ? 110 : 100}
                  />
                );
              })}
            </Pie>
          </PieChart>
        </ChartContainer>

        {/* Legend */}
        <div className="mt-6 space-y-1 px-2">
          {getPieData().map((item, index) => (
            <div
              key={item.subject}
              className={`flex items-center justify-between rounded-md px-2 py-1 transition-all duration-200 ${
                activeIndex === index
                  ? "bg-muted scale-[1.02]"
                  : "hover:bg-muted/50"
              }`}
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-[3px]"
                  style={{ backgroundColor: item.fill }}
                />
                <span className="text-sm font-medium">{item.subject}</span>
              </div>

              <span className="text-sm font-medium">{item.value}%</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
