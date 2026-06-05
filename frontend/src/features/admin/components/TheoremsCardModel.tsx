import { useThemeContext } from "@/app/context/ThemeContext";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getCardBackground } from "@/shared/constants";

type PropsType = {
  title: string;
  description: string;
  category: string;
  cardColor: string;
  image?: { id: string; url: string; name: string } | null;
};
export default function TheoremsCardModel({
  theoremModel,
}: {
  theoremModel: PropsType;
}) {
  const { theme } = useThemeContext();
  const cardColors = getCardBackground(theme);
  return (
    <Card className="relative mx-auto w-full sm:max-w-sm pt-0 shadow-md shadow-cyan-700/12 group">
      <div
        className="relative"
        style={{
          background: `linear-gradient(to bottom left, white, ${theoremModel.cardColor || cardColors[0]} 30%)`,
        }}
      >
        <img
          src={
            theoremModel.image?.id
              ? `${import.meta.env.VITE_STRAPI_URL}${theoremModel.image.url}`
              : "/public/assets/imgs/theme4.png"
          }
          alt="Event cover"
          className="relative aspect-video mx-auto w-60 mt-6 mb-2 object-cover brightness-60 grayscale dark:brightness-40 "
        />
        <div className="absolute hidden dark:block inset-0 bg-black/20 dark:bg-blue-900/30 pointer-events-none min-h-full" />
      </div>
      <CardHeader className="px-6 pb-1 h-full">
        <CardTitle
          className={`text-base font-medium ${theme === "light" && "text-gray-700"}`}
        >
          {theoremModel.title || <span className="italic">Theorem title</span>}
        </CardTitle>
        <CardDescription className="text-sm mb-3">
          {theoremModel.description || (
            <span className="italic">Description will appear here…</span>
          )}
        </CardDescription>
        <div className="flex-center gap-5 mt-auto">
          <Button className="flex-1 text-base h-9 cursor-pointer font-medium shadow-md shadow-gray-500/25  hover:bg-white hover:text-black hover:border-gray-500/60 ">
            Review
          </Button>
          <Button className="flex-1 text-base h-9 cursor-pointer font-medium shadow-md shadow-gray-500/25 bg-white text-black border-gray-500/60">
            Practice
          </Button>
        </div>
      </CardHeader>
    </Card>
  );
}
