import type { HighlightKey } from "@/shared/constants";

export type SentenceText = {
  id_sentence: string;
  type_sentence: "text";
  value: string;
  style?: string;
};

export type SentenceBlank = {
  id_sentence: string;
  type_sentence: "blank";
  rightAnswerId: string | number | null;
  style?: string;
};

export type sentenceType = SentenceText | SentenceBlank;

export type commandeType = {
  idCommande: string;
  labbelCommande: string;
};

export type CorrectAnswerType = {
  id: string;
  blankId: string;
  commandeId: string;
};

export type TaskType = {
  id: string;
  title: string;
  status: "completed" | "in progress" | "not started";
  duration: number; //!! en minutes
  xp?: number;
  sentenceHeader: string; //!!
  problemStatement: string;
  successMessage: string;
  failureMessage: string;
  sentences: string; //HTML + Text
  commandes: commandeType[];
  correctAnswers: CorrectAnswerType[];
};

export type HighlightType = {
  id: string;
  type: HighlightKey;
  value: string;
};

export type AssignmentType = {
  id: string;
  title: string;
  description: string;
  difficulty: DifficultyAssignmentType;
  estimatedTime: number;
  type: string;
  dueInDays: number;
  lastOpened?: string;
  tasks: TaskType[];
};
export type ClassesType =
  | "7ème année"
  | "8ème année"
  | "9ème année"
  | "1ère année"
  | "2ème année - Informatique"
  | "2ème année - Économie"
  | "2ème année - Sciences"
  | "2ème année - Lettres"
  | "2ème année - Technique"
  | "3ème année - Informatique"
  | "3ème année - Économie"
  | "3ème année - Sciences"
  | "3ème année - Mathématiques"
  | "3ème année - Lettres"
  | "3ème année - Technique"
  | "Baccalauréat - Informatique"
  | "Baccalauréat - Économie"
  | "Baccalauréat - Sciences"
  | "Baccalauréat - Mathématiques"
  | "Baccalauréat - Lettres"
  | "Baccalauréat - Technique";

export type CategoryTheorem =
  | "Géométrie"
  | "Algèbre"
  | "Analyse"
  | "Probabilités"
  | "Arithmétique"
  | "Trigonométrie"
  | "Topologie";
export type DifficultyAssignmentType = "Easy" | "Medium" | "Hard";
export type StatusTheoremType = "Published" | "Draft" | "Archived";

export type TheoremType = {
  id: string;
  title: string;
  description: string;
  status?: StatusTheoremType;
  category: CategoryTheorem;
  image?: {
    id: string;
    name: string;
    url: string;
  };
  icon?: string;
  content: string;
  conclusion?: string;
  tags?: {
    id: string;
    label: string;
  }[];
  highlights?: HighlightType[];
  assignments?: AssignmentType[];
  cardColor?: string;
  classes: {
    id: string;
    label: ClassesType;
  }[];
  wordCount: number;
  charCount: number;
  createdAt: string;
  explanationVideoURL?: string;
};

export type currentAnswerType = {
  blankId: string | number;
  rightAnswerId: string | number | null;
  currentAnswerId: string | number | null;
};
export type commandeStateType = commandeType & {
  isUsed: boolean;
};

export type UserType = {
  accountId: string;
  fullName: string;
  email: string;
  image: string;
  birthday: string;
  class: string;
  phone: number;
  createdAt: string;
  id: string;
  address?: string;
};
