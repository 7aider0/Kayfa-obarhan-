import { Field, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect, useState } from "react";
import TheoremAssignmentsCard from "../components/TheoremAssignmentsCard";
import type { TheoremType } from "../types";
import { nbCompletedTasks, nbNotStartedTasks } from "@/shared/utils";
import { useSearchParams } from "react-router-dom";
import { useTheoremContext } from "@/app/context/TheoremContext";
import { useTranslation } from "react-i18next";
import { useUserContext } from "@/app/context/AuthContext";

export default function AssignmentsOverview() {
  const [searchParams] = useSearchParams();
  const theoremId = searchParams.get("theoremId");
  const [activeFilterID, setActiveFilterID] = useState(0);
  const [theorems, setTheorems] = useState<TheoremType[]>([]);
  const { theoremsData } = useTheoremContext();
  const { user } = useUserContext();
  useEffect(() => {
    setTheorems(theoremsData);
  }, [theoremsData]);

  useEffect(() => {
    if (theoremId) {
      const filtered = theoremsData.filter(
        (theorem) => theorem.id === theoremId,
      );
      setTheorems(filtered);
    } else {
      setTheorems(theoremsData);
    }
  }, [theoremId, theoremsData]);

  const filterList = [
    {
      id: 0,
      labell: "All",
      nbResult:
        getNbAssignmentsByFilter().nbCompleted +
        getNbAssignmentsByFilter().nbInProgress +
        getNbAssignmentsByFilter().nbNotStarted,
    },
    {
      id: 1,
      labell: "Completed",
      nbResult: getNbAssignmentsByFilter().nbCompleted,
    },
    {
      id: 2,
      labell: "In Progress",
      nbResult: getNbAssignmentsByFilter().nbInProgress,
    },
    {
      id: 3,
      labell: "Not Started",
      nbResult: getNbAssignmentsByFilter().nbNotStarted,
    },
  ];

  function getNbAssignmentsByFilter() {
    let nbCompleted = 0;
    let nbInProgress = 0;
    let nbNotStarted = 0;

    theorems.forEach((theorem) =>
      theorem.assignments?.forEach((assignment) => {
        if (
          nbCompletedTasks(assignment.tasks, user?.userTaskProgresses || []) ===
            assignment.tasks.length &&
          assignment.tasks.length !== 0
        )
          nbCompleted++;
        else if (nbNotStartedTasks(assignment) === assignment.tasks.length)
          nbNotStarted++;
        else nbInProgress++;
      }),
    );

    return { nbCompleted, nbInProgress, nbNotStarted };
  }
  const { t } = useTranslation();
  return (
    <div className="flex-1 sm:px-6 sm:py-2 max-sm:p-2 pr-0 flex gap-10 ">
      <div className="flex-1">
        <div className="p-2">
          <h1 className="sm:text-3xl max-sm:text-2xl font-medium mb-2">
            {t("practiceArena")}{" "}
          </h1>
        </div>
        {/* Filter Bar */}
        <div className="flex items-center justify-between bg-card border-border border-1 pr-4 rounded-lg">
          <ul className="flex items-center gap-5">
            {filterList.map((el) => (
              <li
                className={`py-2 px-3 hover:bg-[#2e7ccc] text-gray-500 ${el.id == activeFilterID ? "bg-[#2e7ccc] text-white" : ""} rounded-md  hover:text-white text-base font-medium cursor-pointer`}
                onClick={() => setActiveFilterID(el.id)}
              >
                {el.labell} ({el.nbResult})
              </li>
            ))}
          </ul>
          <Field className="w-60 flex! flex-row ">
            <FieldLabel className="w-fit! text-base! text-gray-500">
              Sort
            </FieldLabel>
            <Select>
              <SelectTrigger className="text-base! text-gray-500">
                <SelectValue placeholder="Choose Sort" defaultValue="date1" />
              </SelectTrigger>
              <SelectContent className="">
                <SelectGroup>
                  <SelectItem value="date1">
                    Due Date (Earliest first)
                  </SelectItem>
                  <SelectItem value="date2">Due Date (Latest first</SelectItem>
                  <SelectItem value="progress1">
                    Progress (High → Low)
                  </SelectItem>
                  <SelectItem value="progress2">
                    Progress (Low → High)
                  </SelectItem>
                  <SelectItem value="Difficulty1">
                    Difficulty (Easy → Hard)
                  </SelectItem>
                  <SelectItem value="Difficulty2">
                    Difficulty (Hard → Easy)
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>
        </div>
        {/* Body */}
        <div>
          {theorems.map((theorem) => {
            return (
              <TheoremAssignmentsCard
                theorem={theorem}
                activeFilterID={activeFilterID}
                showAll={!!theoremId}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
