import ModuleCard from "../components/ModuleCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { module_cards } from "@/shared/constants";
import { Button } from "@/components/ui/button";
import StatePanel from "../components/StatePanel";
import { useThemeContext } from "@/app/context/ThemeContext";

export default function WorkSpace() {
  const { theme } = useThemeContext();
  return (
    <>
      <div className="flex-1 sm:px-10 sm:py-5 max-sm:p-2 pr-0">
        <div>
          <div className="p-2">
            <h1 className="sm:text-4xl max-sm:text-2xl font-medium mb-2">
              Your Math Workspace
            </h1>
            <p className="sm:text-xl max-sm:text-base text-gray-500 font-medium">
              <span className="text-foreground font-medium">
                Welcome back, Haider!
              </span>{" "}
              Let's continue your learning journey.
            </p>
          </div>
          <div className="flex flex-col gap-5">
            <div className="sm:mt-5 flex-center flex-1 sm:gap-5 gap-1 flex-wrap">
              {module_cards.map((module, index) => {
                return (
                  <>
                    <ModuleCard {...module} />
                    {index != module_cards.length - 1 && (
                      <FontAwesomeIcon
                        icon={faArrowRight}
                        className="text-lg mx-1 max-sm:mt-2"
                      />
                    )}
                  </>
                );
              })}
            </div>
            <div className="bg-card flex-1 m-1 sm:p-5 p-2 rounded-xl border-gray-400/40 border-2">
              <div className="max-md:mb-5">
                <h1 className="md:text-2xl sm:text-lg text-base  font-medium mb-2">
                  Current Active Concept: Pythagorean Theorem
                </h1>
                <img
                  src="/public/assets/imgs/currentActiveLesson.png"
                  className="cursor-pointer"
                  alt="lesson"
                />
              </div>
              <div className="mt-2 flex max-md:flex-col items-center gap-4">
                {/* Card 1 */}
                <div
                  className={`flex gap-2 pr-4 pt-2 max-md:w-full flex-1 rounded-lg border-2
    ${
      theme === "dark"
        ? "bg-gradient-to-bl from-[#0f1f2b] to-[#132a3a] border-cyan-400/20"
        : "bg-gradient-to-bl from-white to-[#cfe8f3] border-cyan-700/20"
    }`}
                >
                  <img
                    src="/public/assets/imgs/drag&drop1.png"
                    alt="drag-drop-icon"
                    className="h-20 max-sm:h-17"
                  />
                  <div className="w-full">
                    <h3
                      className={`text-lg max-sm:text-base font-medium ${
                        theme === "dark" ? "text-white" : "text-gray-900"
                      }`}
                    >
                      Drag & Drop Fractions
                    </h3>

                    <div className="flex items-center justify-between w-full">
                      <p
                        className={`${
                          theme === "dark" ? "text-gray-400" : "text-gray-500"
                        } text-sm`}
                      >
                        Practice matching fractions by dragging them to the
                        correct values.
                      </p>

                      <Button
                        className={`px-8 max-sm:px-5 cursor-pointer
                        ${
                          theme === "dark"
                            ? "bg-cyan-400 hover:bg-cyan-500 text-black"
                            : "bg-cyan-500 hover:bg-cyan-600 text-white"
                        }`}
                      >
                        Start
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Card 2 */}
                <div
                  className={`flex gap-2 pr-4 pt-2 max-md:w-full flex-1 rounded-lg border-2
                  ${
                    theme === "dark"
                      ? "bg-gradient-to-bl from-[#0f1f2b] to-[#132a3a] border-cyan-400/20"
                      : "bg-gradient-to-bl from-white to-[#cfe8f3] border-cyan-700/20"
                  }`}
                >
                  <img
                    src="/public/assets/imgs/puzzle.png"
                    alt="puzzle-icon"
                    className="h-20 max-sm:h-17"
                  />
                  <div className="w-full">
                    <h3
                      className={`text-lg font-medium max-sm:text-base ${
                        theme === "dark" ? "text-white" : "text-gray-900"
                      }`}
                    >
                      Logic Puzzle
                    </h3>

                    <div className="flex items-center w-full justify-between">
                      <p
                        className={`${
                          theme === "dark" ? "text-gray-400" : "text-gray-500"
                        } text-sm`}
                      >
                        Solve fun logic challenges to improve reasoning and
                        problem-solving.
                      </p>

                      <Button
                        className={`px-8 cursor-pointer max-sm:px-5
                        ${
                          theme === "dark"
                            ? "bg-cyan-400 hover:bg-cyan-500 text-black"
                            : "bg-cyan-500 hover:bg-cyan-600 text-white"
                        }`}
                      >
                        Start
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <StatePanel />
    </>
  );
}
