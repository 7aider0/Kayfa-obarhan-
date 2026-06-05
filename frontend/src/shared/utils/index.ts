import type { AssignmentType, TaskType } from "@/features/user/types";

export const capitalize = (str: string) => {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export function nbCompletedTasks(
  tasks: TaskType[],
  userTaskProgresses: { taskId: string; xp: number }[],
): number {
  return tasks?.reduce(
    (prev, task) =>
      userTaskProgresses.find((el) => el.taskId === task.id) ? prev + 1 : prev,
    0,
  );
}
export function nbInProgressTasks(assignment: AssignmentType): number {
  return assignment.tasks?.reduce(
    (prev, task) => (task.status === "in progress" ? prev + 1 : prev),
    0,
  );
}
export function nbNotStartedTasks(assignment: AssignmentType): number {
  return assignment.tasks?.reduce(
    (prev, task) => (task.status === "not started" ? prev + 1 : prev),
    0,
  );
}

export function getMonthlyUsersData(users: any[], lang: string = "en") {
  const monthMap: Record<number, number> = {};

  users.forEach((user) => {
    const month = new Date(user.createdAt).getMonth(); // 0–11
    monthMap[month] = (monthMap[month] || 0) + 1;
  });

  const monthNames: Record<string, string[]> = {
    ar: [
      "جانفي",
      "فيفري",
      "مارس",
      "أفريل",
      "ماي",
      "جوان",
      "جويلية",
      "أوت",
      "سبتمبر",
      "أكتوبر",
      "نوفمبر",
      "ديسمبر",
    ],
    fr: [
      "Janvier",
      "Février",
      "Mars",
      "Avril",
      "Mai",
      "Juin",
      "Juillet",
      "Août",
      "Septembre",
      "Octobre",
      "Novembre",
      "Décembre",
    ],
    en: [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ],
  };

  const names = monthNames[lang] ?? monthNames["en"];

  return Object.entries(monthMap)
    .sort(([a], [b]) => Number(a) - Number(b))
    .map(([monthIndex, count]) => ({
      month: names[Number(monthIndex)],
      desktop: count,
      mobile: 0,
    }));
}