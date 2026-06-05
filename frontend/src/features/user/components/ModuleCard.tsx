import { useThemeContext } from "@/app/context/ThemeContext";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

type ModuleCardProps = {
  imgPath: string;
  title: string;
  description: string;
  btnText: string;
  route: string;
  bgType: "blue" | "green" | "purple";
};
export default function ModuleCard({
  imgPath,
  title,
  description,
  btnText,
  bgType,
  route,
}: ModuleCardProps) {
  const { theme } = useThemeContext();
  const firstColor =
    theme === "light"
      ? bgType == "blue"
        ? "#dff0f8"
        : bgType == "green"
          ? "#e4f6f1"
          : "#eadef6"
      : bgType == "blue"
        ? "#0f1f2b"
        : bgType == "green"
          ? "#0f2a24"
          : "#1c1a2b";

  const secondColor =
    theme === "light"
      ? bgType == "blue"
        ? "#429dd9"
        : bgType == "green"
          ? "#32bda3"
          : "#7d6bbb"
      : bgType == "blue"
        ? "#5ab0f0"
        : bgType == "green"
          ? "#3dd6b6"
          : "#9a8cf2";
  return (
    <div
      style={{
        background: `${theme === "light" ? `linear-gradient(to bottom left, white, ${firstColor} 35%)` : firstColor}`,
        borderColor: secondColor + "9e",
        boxShadow: `0 1px 2px ${secondColor}8e`,
      }}
      className="md:p-4 py-3 px-2 md:px-5 md:max-w-60 max-md:w-40 max-sm:mt-3 max-md:h-[245px] max-sm:h-[220px]  rounded-lg border-2 hover:shadow-md hover:scale-105"
    >
      <div className="flex items-center flex-col max-md:justify-between h-full">
        <img src={imgPath} alt="book" className="h-30 -mt-2 max-sm:h-20" />
        <h2 className="md:text-xl font-bold -mt-2 sm:mb-2">{title}</h2>
        <p className="font-medium md:text-base text-xs text-center">
          {description}
        </p>
        <Button
          style={{
            backgroundColor: secondColor,
            boxShadow: `0 1px 2px ${secondColor}`,
          }}
          className="w-full md:text-lg h-9 mt-2 cursor-pointer"
        >
          <Link to={route}>{btnText}</Link>
        </Button>
      </div>
    </div>
  );
}
