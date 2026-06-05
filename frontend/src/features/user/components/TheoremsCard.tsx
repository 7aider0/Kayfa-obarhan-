import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import type { TheoremType } from "../types";
import { Badge } from "@/components/ui/badge";
import { faPenToSquare, faTrashCan } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useUserContext } from "@/app/context/AuthContext";
import CreateTheoremPopup from "@/features/admin/components/CreateTheoremPopup";
import { DeleteAlertDialog } from "@/features/admin/components/DeleteAlertDialog";
import { useTranslation } from "react-i18next";
import { useThemeContext } from "@/app/context/ThemeContext";

export default function TheoremsCard({
  theorem,
  isAdmin,
}: {
  theorem: TheoremType;
  isAdmin: boolean;
}) {
  const { user } = useUserContext();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { theme } = useThemeContext();
  const imageUrl = `${import.meta.env.VITE_STRAPI_URL}${theorem.image?.url}`;

  if (theorem.status !== "Published") return;
  return (
    <Card className="relative mx-auto w-full sm:max-w-sm pt-0 shadow-md shadow-cyan-700/12 group">
      <div
        className="relative"
        style={{
          background: `linear-gradient(to bottom left, white, ${theorem.cardColor} 30%)`,
        }}
      >
        <div className="relative aspect-video w-full h-30 mt-6 mb-2">
          {theorem.image?.url && (
            <img
              src={imageUrl}
              alt="Event cover"
              className="w-full h-full object-cover"
            />
          )}

          {/* Dark mode tint */}
        </div>
        <div className="absolute hidden dark:block inset-0 bg-black/20 dark:bg-blue-900/30 pointer-events-none min-h-full" />
        {user?.isAdmin && (
          <div className="absolute top-3 right-3 flex gap-1">
            <CreateTheoremPopup
              id={theorem.id}
              title={theorem.title}
              description={theorem.description}
              category={theorem.category}
              image={
                theorem.image || {
                  url: "/public/assets/imgs/image_notAvailable_placeholder.png",
                }
              }
              cardColor={theorem.cardColor}
              classes={theorem.classes}
            >
              <Badge
                variant="secondary"
                className="group cursor-pointer flex gap-1.25 items-center py-3! px-2.5 border-[1.5px] border-[#fde68a] bg-[#fffbeb] text-[#d9903e] hover:bg-[#fff8de] hover:border-[#d97706d2]"
              >
                <FontAwesomeIcon icon={faPenToSquare} className="ml-1" />
                <span className="w-0 text-[0px] group-hover:w-10 duration-400! group-hover:text-xs!">
                  {t("modify")}
                </span>
              </Badge>
            </CreateTheoremPopup>
            <DeleteAlertDialog theoremId={theorem.id} type="theorem">
              <Badge
                variant="secondary"
                className="cursor-pointer flex gap-1.25 items-center py-3 px-2.5 border-[1.5px] border-[#fecaca] bg-[#fff5f5] text-[#ef4444] hover:bg[#fee2e2] hover:border-[#ef4444] "
              >
                <FontAwesomeIcon icon={faTrashCan} className="ml-1" />
                <span className="w-0 text-[0px] group-hover:w-10 duration-400! group-hover:text-xs!">
                  {t("delete")}
                </span>
              </Badge>
            </DeleteAlertDialog>
          </div>
        )}
      </div>
      <CardHeader className="px-6 pb-1 h-full">
        <CardTitle className="text-lg font-medium">{theorem.title}</CardTitle>
        <CardDescription className="font-medium text-sm mb-3 line-clamp-2">
          {theorem.description}
        </CardDescription>
        <div className="flex-center gap-5 mt-auto">
          <Button
            className={`flex-1 text-base h-9 cursor-pointer font-medium border-2 shadow-md shadow-gray-500/10 ${
              theme === "light"
                ? "text-[#eef6f9] bg-[#4780d6] border-blue-700/50 hover:text-[#4780d6] hover:bg-[#eef6f9]"
                : "text-[#0b1220] bg-[#3b82f6] border-blue-500/40 hover:text-[#e5edff] hover:bg-[#2563eb]"
            }`}
            onClick={() => navigate(`${theorem.id} `)}
          >
            {t("review")}
          </Button>

          <Button
            className={`flex-1 text-base h-9 cursor-pointer font-medium border-2 shadow-md shadow-gray-500/10 ${
              theme === "light"
                ? "bg-[#eef6f9] text-[#5f9daf] border-cyan-700/20 hover:text-[#eef6f9] hover:bg-[#5f9daf]"
                : "bg-[#0f2a2a] text-[#67e8f9] border-cyan-500/30 hover:text-[#0b1220] hover:bg-[#22d3ee]"
            }`}
            onClick={() =>
              navigate(
                `/${isAdmin ? "admin" : "user"}/assignments?theoremId=${theorem.id}`,
              )
            }
          >
            {t("practice")}
          </Button>
        </div>
      </CardHeader>
    </Card>
  );
}
