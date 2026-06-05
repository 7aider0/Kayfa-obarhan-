import { Label, Pie, PieChart } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCompassDrafting,
  faShapes,
  faSquareRootVariable,
  faStar as starSolid,
} from "@fortawesome/free-solid-svg-icons";
import { faStar as starReg } from "@fortawesome/free-regular-svg-icons";
import { Button } from "@/components/ui/button";
import { useThemeContext } from "@/app/context/ThemeContext";
import { useUserContext } from "@/app/context/AuthContext";
export default function StatePanel() {
  const { theme } = useThemeContext();
  const { user } = useUserContext();
  const getChartData = (theme: string) => {
    return [
      {
        browser: "other",
        visitors: 10,
        fill: theme === "dark" ? "#4b5e73" : "#d2deea",
      },
      {
        browser: "Algebre",
        visitors: 30,
        fill: theme === "dark" ? "#3dd6b6" : "#31c49f",
      },
      {
        browser: "Geometry",
        visitors: 40,
        fill: theme === "dark" ? "#2fd1c0" : "#25b8a6",
      },
      {
        browser: "Triangle",
        visitors: 10,
        fill: theme === "dark" ? "#3bb8d4" : "#2598b0",
      },
      {
        browser: "Game",
        visitors: 33,
        fill: theme === "dark" ? "#5a9bff" : "#217bdd",
      },
    ];
  };

  const chartConfig = {
    visitors: {
      label: "Visitors",
    },
    chrome: {
      label: "Chrome",
      color: "var(--chart-1)",
    },
    safari: {
      label: "Safari",
      color: "var(--chart-2)",
    },
    firefox: {
      label: "Firefox",
      color: "var(--chart-3)",
    },
    edge: {
      label: "Edge",
      color: "var(--chart-4)",
    },
    other: {
      label: "Other",
      color: "var(--chart-5)",
    },
  } satisfies ChartConfig;

  const achievement = [
    {
      id: 1,
      icon: faSquareRootVariable,
      label: "Algebra Ace",
      color: "blue",
    },
    {
      id: 1,
      icon: faShapes,
      label: "Triangles Master",
      color: "yellow",
    },
    {
      id: 1,
      icon: faCompassDrafting,
      label: "Geometry Actor",
      color: "purple",
    },
    {
      id: 1,
      icon: starReg,
      label: "Simple Master",
      color: "green",
    },
  ];

  const getFirstandSecondColor = (
    colorName: string,
    theme: string,
  ): { firstColor: string; secondColor: string } => {
    if (theme === "dark") {
      return {
        firstColor:
          colorName == "blue"
            ? "#0f1f3a"
            : colorName == "yellow"
              ? "#2a241a"
              : colorName == "purple"
                ? "#1c1533"
                : "#0f2a2b",

        secondColor:
          colorName == "blue"
            ? "#4a8df6"
            : colorName == "yellow"
              ? "#e6b980"
              : colorName == "purple"
                ? "#9b7bff"
                : "#3ec7b8",
      };
    }

    // light mode (your original, slightly polished)
    return {
      firstColor:
        colorName == "blue"
          ? "#d1e5f9"
          : colorName == "yellow"
            ? "#f9eadb"
            : colorName == "purple"
              ? "#e2d2f6"
              : "#c6e9eb",

      secondColor:
        colorName == "blue"
          ? "#0f4093"
          : colorName == "yellow"
            ? "#8e7060"
            : colorName == "purple"
              ? "#240e71"
              : "#1a665a",
    };
  };
  console.log(user)
  return (
    <div className="w-full max-w-60 bg-card mt-10 mx-10 max-xl:hidden h-fit rounded-lg p-5 border-gray-400/40 border-2 shadow-lg">
      <div>
        <h2 className="text-2xl font-semibold">Quick Stats</h2>
        <div>
          <h3 className="text-center font-medium mt-3 mb-1 text-lg">
            Overall Progress
          </h3>
          <ChartContainer
            config={chartConfig}
            className="mx-auto aspect-square max-h-[200px] -mt-5"
          >
            <PieChart>
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Pie
                data={getChartData(theme)}
                dataKey="visitors"
                nameKey="browser"
                innerRadius={60}
                strokeWidth={5}
              >
                <Label
                  content={({ viewBox }) => {
                    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                      return (
                        <text
                          x={viewBox.cx}
                          y={viewBox.cy}
                          textAnchor="middle"
                          dominantBaseline="middle"
                        >
                          <tspan
                            x={viewBox.cx}
                            y={viewBox.cy}
                            className="fill-foreground text-4xl font-bold"
                          >
                            {user?.userTaskProgresses?.reduce(
                              (total, el) => total + el.xp,
                              0,
                            ) ?? 0}xp
                          </tspan>
                        </text>
                      );
                    }
                  }}
                />
              </Pie>
            </PieChart>
          </ChartContainer>
        </div>
        <hr className="border" />
        <div className="text-center py-2">
          <h3 className="font-medium text-lg">Current Streak</h3>
          <p className="text-2xl font-semibold ">12 Days</p>
        </div>
        <hr className="border" />
        <div className="text-center py-2 flex-center gap-2">
          <div
            className={`w-11 h-11 rounded-full flex-center
                      ${
                        theme === "dark"
                          ? "bg-[#3a2a12]" // dark warm orange background
                          : "bg-[#f0ae4e]"
                      }`}
          >
            <FontAwesomeIcon
              icon={starSolid}
              className={`text-2xl
              ${
                theme === "dark"
                  ? "text-[#ffd27a]" // brighter gold for visibility
                  : "text-[#f8f3ed]"
              }`}
            />
          </div>
          <div className="text-start">
            <h3 className="font-medium text-lg">Next Milestone :</h3>
            <p className="text-2xl font-semibold ">Geometry</p>
          </div>
        </div>
        <hr className="border" />
        <div className="pt-2">
          <h3 className="font-semibold text-lg mb-1.5">Recent Achievement</h3>
          <ul className="flex flex-col gap-2">
            {achievement.map((achiv) => {
              return (
                <li key={achiv.id} className="flex items-center gap-2">
                  <div
                    className={`flex-center w-7 h-7 rounded-full`}
                    style={{
                      backgroundColor: getFirstandSecondColor(
                        achiv.color,
                        theme,
                      ).firstColor,
                    }}
                  >
                    <FontAwesomeIcon
                      icon={achiv.icon}
                      className={`text-xs`}
                      style={{
                        color: getFirstandSecondColor(achiv.color, theme)
                          .secondColor,
                      }}
                    />
                  </div>
                  <span className="font-medium">{achiv.label}</span>
                </li>
              );
            })}
          </ul>
          <div className="flex-center">
            <Button className="bg-cyan-500 hover:bg-cyan-600 shadow-md mx-auto! mt-2 text-lg cursor-pointer">
              View Achievements
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
