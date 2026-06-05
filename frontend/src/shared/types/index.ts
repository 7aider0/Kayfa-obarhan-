import type {
  AssignmentType,
  StatusTheoremType,
  TaskType,
  TheoremType,
} from "@/features/user/types";

export type LanguageCodeType = "fr" | "en" | "ar";

export type IContext_User = {
  id: string | null;
  documentId: string;
  isAdmin: boolean;
  accountId?: string;
  fullName: string;
  email: string;
  image: string;
  birthday: string;
  class: string;
  phone: number;
  address?: string;
  password?: string;
  userTaskProgresses: {
    taskId: string;
    xp: number;
  }[];
};

export type IContext_User_State = {
  user: IContext_User | null;
  token: string | null;
  setUser: React.Dispatch<React.SetStateAction<IContext_User | null>>;
  setRefresh: React.Dispatch<React.SetStateAction<boolean>>;
  isLoading: boolean;
  signInAccount: (
    identifier: string,
    password: string,
  ) => Promise<IContext_User | null>;
  signUpAccount: (user: IContext_User) => Promise<IContext_User | null>;
  SignOutSession: () => void;
  updateUser: (
    user: IContext_User,
    token: string,
  ) => Promise<IContext_User | null>;
  getAllUsers: () => Promise<any>;
};

export type IContext_Theorems_State = {
  theoremsData: TheoremType[];
  isLoading: boolean;
  addTheorem: (newTheorem: TheoremType, imageFile?: File) => void;
  deleteTheorem: (theoremId: string) => void;
  getTheoremById: (theoremId: string) => TheoremType | null;
  updateTheorem: (theorem: Partial<TheoremType> & { id: string }) => void;
  updateStatus: (theoremId: string, newStats: StatusTheoremType) => void;
  addAssignment: (theoremId: string, assignment: AssignmentType) => void;
  updateAssignment: (
    theoremId: string,
    assignment: Partial<AssignmentType>,
  ) => void;
  deleteAssignment: (assignment: AssignmentType) => void;
  getAssignmentById: (
    theoremId: string,
    assignmentId: string,
  ) => AssignmentType | null;
  addTask: (assignmentId: string, newTask: TaskType) => void;
  updateTask: (
    theoremId: string,
    assignmentId: string,
    newTask: TaskType,
  ) => void;
  deleteTask: (task: TaskType) => void;
  getTaskById: (
    theoremId: string,
    assignmentId: string,
    taskId: string,
  ) => TaskType | null;
  markTaskAsCompleted: (taskId: string, xp: number) => void;
};
