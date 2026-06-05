import { Card, CardContent } from "@/components/ui/card";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import CreateTheoremPopup from "./CreateTheoremPopup";
import CreateAssignmentPopup from "./CreateAssignmentPopup";
import { useTranslation } from "react-i18next";
import { useThemeContext } from "@/app/context/ThemeContext";

export default function TheoremCardAdd({
  type,
  theoremId,
}: {
  type: "theorem" | "assignment";
  theoremId?: string; // i need it only when i wanna create an assignment
}) {
  const { t } = useTranslation();
  const { theme } = useThemeContext();
  if (type === "theorem") {
    return (
      <CreateTheoremPopup>
        <Card
          className={`relative mx-auto w-full h-full ${
            type === "theorem" ? "min-h-75" : "min-h-60"
          } sm:max-w-sm pt-0 shadow-md ${
            theme === "light"
              ? "shadow-cyan-700/12 border-cyan-500 hover:bg-cyan-50"
              : "shadow-cyan-900/30 border-cyan-400 hover:bg-[#0f2a2a]"
          } group border-dashed border flex-center cursor-pointer`}
        >
          <CardContent className="flex flex-col gap-2 text-center">
            <span
              className={`p-4 rounded-full w-fit mx-auto flex-center ${
                theme === "light" ? "bg-cyan-100/50" : "bg-[#0f2a2a]"
              }`}
            >
              <FontAwesomeIcon
                icon={faPlus}
                className={`text-lg ${
                  theme === "light" ? "text-cyan-600" : "text-cyan-400"
                }`}
              />
            </span>

            <div
              className={`text-lg font-medium ${
                theme === "light" ? "text-cyan-600" : "text-cyan-400"
              }`}
            >
              {t("newTheorem")}
            </div>

            <p
              className={`font-medium ${
                theme === "light" ? "text-[#73726C]" : "text-[#9ca3af]"
              }`}
            >
              {t("clickToCreate")}
            </p>
          </CardContent>
        </Card>
      </CreateTheoremPopup>
    );
  } else {
    return (
      <>
        {" "}
        {theoremId && (
          <CreateAssignmentPopup theoremId={theoremId}>
            <Card
              className={`relative mx-auto w-full h-full ${
                type === "theorem" ? "min-h-75" : "min-h-60"
              } sm:max-w-sm pt-0 shadow-md ${
                theme === "light"
                  ? "shadow-cyan-700/12 border-cyan-500 hover:bg-cyan-50"
                  : "shadow-cyan-900/30 border-cyan-400 hover:bg-[#0f2a2a]"
              } group border-dashed border flex-center cursor-pointer`}
            >
              <CardContent className="flex flex-col gap-2 text-center">
                <span
                  className={`p-4 rounded-full w-fit mx-auto flex-center ${
                    theme === "light" ? "bg-cyan-100/50" : "bg-[#0f2a2a]"
                  }`}
                >
                  <FontAwesomeIcon
                    icon={faPlus}
                    className={`text-lg ${
                      theme === "light" ? "text-cyan-600" : "text-cyan-400"
                    }`}
                  />
                </span>

                <div
                  className={`text-lg font-medium ${
                    theme === "light" ? "text-cyan-600" : "text-cyan-400"
                  }`}
                >
                  {type === "assignment" && t("newAssignment")}
                </div>

                <p
                  className={`font-medium ${
                    theme === "light" ? "text-[#73726C]" : "text-[#9ca3af]"
                  }`}
                >
                  {t("clickToCreate")}
                </p>
              </CardContent>
            </Card>
          </CreateAssignmentPopup>
        )}
      </>
    );
  }
}
