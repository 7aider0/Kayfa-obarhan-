import type {
  CategoryTheorem,
  DifficultyAssignmentType,
  StatusTheoremType,
  TheoremType,
} from "@/features/user/types";
import type { LanguageCodeType } from "../types";
import { type Theme } from "@/app/context/ThemeContext";

export const Languages: { code: LanguageCodeType; label: string }[] = [
  {
    code: "en",
    label: "English",
  },
  {
    code: "fr",
    label: "Français",
  },
  {
    code: "ar",
    label: "Arabic",
  },
];

/*
export const navBarLinks = [
  {
    route: "/",
    label: "Home",
  },
  {
    route: "/offers",
    label: "Offers",
  },
  {
    route: "/services",
    label: "Services",
  },
  {
    route: "/aboutUs",
    label: "About Us",
  },
  {
    route: "/contactUs",
    label: "Contact Us",
  },
];
*/
/*
export const heroSection = [
  {
    title: "منصة ذكية لتعلّم الرياضيات بسهولة",
    subtitle:
      "ابدأ بفهم القواعد والنظريات، ثم طبّقها عبر تمارين تفاعلية وألعاب ممتعة، واختبر مستواك من خلال امتحانات شاملة في أي وقت.",
    btn: "اكتشف المزيد",
    imgPath: "/public/assets/imgs/hero1.png",
    btnPath: "/user",
  },
  {
    title: "تعلّم الرياضيات باللعب",
    subtitle:
      "اضرب الكرات وفق الإشارات الحسابية، ستزداد نقاطك كلما أدرت العمليات بسرعة وبشكل صحيح… ومع كل مستوى جديد يرتفع التحدي وتزداد الصعوبة",
    btn: "ابدأ الآن",
    imgPath: "/public/assets/imgs/hero2.png",
    btnPath: "/user",
  },
];*/

/*
export const servicesSection = [
  {
    title: "الدروس التفاعلية",
    description:
      "محتوى تعليمي مبسّط ومنظم يساعد التلميذ على فهم القواعد والنظريات في الرياضيات خطوة بخطوة",
    imgPath: "/public/assets/imgs/service1.png",
    btn:"..."
  },
  {
    title: "تمارين بالسحب والإفلات (Drag and Drop) ",
    description:
      "تمارين تفاعلية تعتمد على السحب والإفلات، تمكّن التلميذ من التطبيق العملي بطريقة ممتعة وسهلة.",
    imgPath: "/public/assets/imgs/service2.png",
    btn:"..."
  },
  {
    title: "اختبارات تقييمية",
    description:
      "اختبارات متنوعة تساعد على قياس مستوى التلميذ وتحديد نقاط القوة والضعف لتحسين الأداء",
    imgPath: "/public/assets/imgs/service3.png",
    btn:"..."
  },
  {
    title: "ألعاب تعليمية",
    description:
      "ألعاب ممتعة في الرياضيات تطوّر سرعة التفكير والمهارات الحسابية بطريقة تفاعلية",
    imgPath: "/public/assets/imgs/service4.png",
    btn:"..."
  },
  {
    title: "متابعة وتقييم مستمر",
    description:
      "نظام ذكي لمتابعة تقدم التلميذ وتحليل نتائجه لضمان تحسين مستواه باستمرار.",
    imgPath: "/public/assets/imgs/service5.png",
    btn:"..."
  },
];


export const linksSideBarUser = [
  {
    id: "1",
    label: "My Dashboard",
    route: "/user",
    icon: faHouse,
  },
  {
    id: "2",
    label: "Theorems",
    route: "/user/theorems",
    icon: faLeanpub,
  },
  {
    id: "3",
    label: "Practice Arena",
    route: "/user/assignments",
    icon: faShapes,
  },
  {
    id: "4",
    label: "Exam Center",
    route: "/user/exams",
    icon: faClipboardList,
  },
  {
    id: "5",
    label: "Game Zone",
    route: "/user/games",
    icon: faGamepad,
  },
  {
    id: "6",
    label: "Setting",
    route: "/user/settings",
    icon: faGear,
  },
];

export const linksSideBarAdmin = [
  {
    groupTitle: "MAIN",
    links: [
      {
        id: "1",
        label: "OverView",
        route: "/admin",
        icon: faMagnifyingGlassChart,
      },
      {
        id: "2",
        label: "Students",
        route: "/admin/students",
        icon: faUser,
      },
      {
        id: "3",
        label: "Analytics",
        route: "/admin/analytics",
        icon: faChartLine,
      },
    ],
  },
  {
    groupTitle: "CONTENT",
    links: [
      {
        id: "4",
        label: "Theorems",
        route: "/admin/theorems",
        icon: faBookOpen,
      },
      {
        id: "5",
        label: "Practice Arena",
        route: "/admin/assignments",
        icon: faShapes,
      },
      {
        id: "6",
        label: "Exams",
        route: "/admin/exams",
        icon: faFileLines,
      },
      {
        id: "7",
        label: "Achievements",
        route: "/admin/achievements",
        icon: faStar,
      },
    ],
  },
  {
    groupTitle: "PLATFORM",
    links: [
      {
        id: "8",
        label: "Support",
        route: "/admin/support",
        icon: faMessage,
      },
      {
        id: "9",
        label: "Settings",
        route: "/admin/settings",
        icon: faGear,
      },
    ],
  },
];
*/
export const module_cards = [
  {
    imgPath: "/public/assets/imgs/moduleLearning.png",
    title: "Theorem Library",
    description:
      "Review key math principales, like Pythagorean Theorem and Calculus fundamentales.",
    btnText: "Start Learning",
    bgType: "blue",
    route: "/user/theorems",
  },
  {
    imgPath: "/public/assets/imgs/modulePractice.png",
    title: "Practice Arena",
    description:
      "Apply your knowledge with engaging exercices. Drag, drop and solve.",
    btnText: "Practice Now",
    bgType: "green",
    route: "/user/assignments",
  },
  {
    imgPath: "/public/assets/imgs/moduleExam.png",
    title: "Exam Center",
    description:
      "Test your mastery and take timed assessements. Prove what you've learned",
    btnText: "Take a Test",
    bgType: "purple",
    route: "/test",
  },
];

export const theoremsList = [
  {
    id: 1,
    imgPath: "/public/assets/imgs/theme1.png",
    title: "Midpoint of a segment",
    description:
      "A practical talk on component APIs, accessibility, and shipping faster.",
    colorCard: "purple",
  },
  {
    id: 2,
    imgPath: "/public/assets/imgs/theme2.png",
    title: "Collinear Points",
    description:
      "Understand when three or more points lie on the same straight line.",
    colorCard: "blue",
  },
  {
    id: 3,
    imgPath: "/public/assets/imgs/theme3.png",
    title: "Right Triangle",
    description: "Explore triangles with one 90° angle and their properties",
    colorCard: "yellow",
  },
  {
    id: 4,
    imgPath: "/public/assets/imgs/theme4.png",
    title: "Enarging Triangle",
    description: "Study triangles with angles  and the same properties",
    colorCard: "blue",
  },
  {
    id: 4,
    imgPath: "/public/assets/imgs/theme5.png",
    title: "Isosceles Triangle",
    description: "Study triangles with two equal thes and equal base angles",
    colorCard: "yellow",
  },
  {
    id: 4,
    imgPath: "/public/assets/imgs/theme6.png",
    title: "Equilateral Triangle",
    description:
      "all sides and angles are equal in this perfectly balanced triangle.",
    colorCard: "purplpe",
  },
];

export const classes = [
  {
    groupLabel: "Preparatoire",
    items: [
      { label: "7ème année", value: "7" },
      { label: "8ème année", value: "8" },
      { label: "9ème année", value: "9" },
    ],
  },
  {
    groupLabel: "Secondaire",
    items: [
      { label: "1ère année", value: "1" },

      { label: "2ème année - Informatique", value: "2info" },
      { label: "2ème année - Économie", value: "2eco" },
      { label: "2ème année - Sciences", value: "2sci" },
      { label: "2ème année - Lettres", value: "2lettres" },
      { label: "2ème année - Technique", value: "2tech" },

      { label: "3ème année - Informatique", value: "3info" },
      { label: "3ème année - Économie", value: "3eco" },
      { label: "3ème année - Sciences", value: "3sci" },
      { label: "3ème année - Mathématiques", value: "3math" },
      { label: "3ème année - Lettres", value: "3lettres" },
      { label: "3ème année - Technique", value: "3tech" },

      { label: "Baccalauréat - Informatique", value: "bac_info" },
      { label: "Baccalauréat - Économie", value: "bac_eco" },
      { label: "Baccalauréat - Sciences", value: "bac_sci" },
      { label: "Baccalauréat - Mathématiques", value: "bac_math" },
      { label: "Baccalauréat - Lettres", value: "bac_lettres" },
      { label: "Baccalauréat - Technique", value: "bac_tech" },
    ],
  },
];

export type HighlightKey =
  | "info"
  | "success"
  | "warning"
  | "error"
  | "formula"
  | "tip"
  | "definition";

export const categoryTheorem: CategoryTheorem[] = [
  "Géométrie",
  "Algèbre",
  "Analyse",
  "Probabilités",
  "Arithmétique",
  "Trigonométrie",
  "Topologie",
];

export const getHeroSection = (isAdmin: boolean) => {
  if (isAdmin) {
    return {};
  }else{
    return {}
  }
};
export const getCategoryBadgeColors = (
  theme: Theme,
): Record<CategoryTheorem, { bg: string; text: string }> => ({
  Géométrie: {
    bg: theme === "light" ? "#E0F2FE" : "#1e3a4a",
    text: theme === "light" ? "#0284C7" : "#38bdf8",
  },
  Algèbre: {
    bg: theme === "light" ? "#F3E8FF" : "#2e1a47",
    text: theme === "light" ? "#7C3AED" : "#a78bfa",
  },
  Analyse: {
    bg: theme === "light" ? "#ECFDF5" : "#0f2f2a",
    text: theme === "light" ? "#059669" : "#34d399",
  },
  Probabilités: {
    bg: theme === "light" ? "#FEF3C7" : "#3a2a12",
    text: theme === "light" ? "#D97706" : "#fbbf24",
  },
  Arithmétique: {
    bg: theme === "light" ? "#FFE4E6" : "#3a1b22",
    text: theme === "light" ? "#E11D48" : "#fb7185",
  },
  Trigonométrie: {
    bg: theme === "light" ? "#EDE9FE" : "#2e1a4d",
    text: theme === "light" ? "#5B21B6" : "#c4b5fd",
  },
  Topologie: {
    bg: theme === "light" ? "#F1F5F9" : "#1e293b",
    text: theme === "light" ? "#334155" : "#cbd5e1",
  },
});

export const StatusTheorem: StatusTheoremType[] = [
  "Published",
  "Draft",
  "Archived",
];

export const getStatusColors = (
  theme: Theme,
): Record<StatusTheoremType, { bg: string; text: string }> => ({
  Published: {
    bg: theme === "light" ? "#DCFCE7" : "#1e2a44",
    text: theme === "light" ? "#16A34A" : "#22c55e",
  },
  Draft: {
    bg: theme === "light" ? "#FEF3C7" : "#3a2f1b",
    text: theme === "light" ? "#D97706" : "#fbbf24",
  },
  Archived: {
    bg: theme === "light" ? "#FEE2E2" : "#3b1f1f",
    text: theme === "light" ? "#DC2626" : "#f87171",
  },
});

export const getCardBackground = (theme: Theme): string[] =>
  theme === "light"
    ? ["#eeedfe", "#e6f1fb", "#e1f5ee", "#faeeda", "#faece7", "#eaf3de"]
    : ["#2a244a", "#1e2f3f", "#1b3328", "#3a2f1b", "#3a2622", "#2a3a1f"];

export const DifficultyAssignmen: DifficultyAssignmentType[] = [
  "Easy",
  "Medium",
  "Hard",
];

export const PracticeModes = [
  {
    value: "standard",
    title: "Standard Mode",
    description: "Mixed questions with instant feedback",
  },
  {
    value: "timed",
    title: "Timed Mode",
    description: "Answer questions under time pressure",
  },
  {
    value: "exam",
    title: "Exam Mode",
    description: "No hints or feedback until the end",
  },
  {
    value: "review",
    title: "Review Mode",
    description: "Focus on previously incorrect answers",
  },
];
export const getDifficultyColors = (
  theme: Theme,
): Record<"Easy" | "Medium" | "Hard", { bg: string; text: string }> => ({
  Easy: {
    bg: theme === "light" ? "#cbe4dd" : "#1b3328",
    text: theme === "light" ? "#163622" : "#4ade80",
  },
  Medium: {
    bg: theme === "light" ? "#fce7c2" : "#2a1f0f",
    text: theme === "light" ? "#6c4106" : "#fbbf24",
  },
  Hard: {
    bg: theme === "light" ? "#f6cecf" : "#2a1515",
    text: theme === "light" ? "#9f2d38" : "#fb7185",
  },
});

export const getProgressColors = (theme: Theme) => ({
  track: theme === "light" ? "#e9e9ef" : "#1e293b",

  completed: {
    bar: theme === "light" ? "#369f77" : "#34d399",
    icon: theme === "light" ? "#8bcc76" : "#4ade80",
    text: theme === "light" ? "#1a6a47" : "#86efac",
  },

  inProgress: {
    bar: theme === "light" ? "#fecc18" : "#fbbf24",
    icon: theme === "light" ? "#fcbe06" : "#facc15",
    text: theme === "light" ? "#a5590d" : "#fcd34d",
  },

  notStarted: {
    text: theme === "light" ? "#6b7280" : "#9ca3af",
  },
});

export const getAssignmentButtonColors = (theme: Theme) => ({
  completed: {
    bg: theme === "light" ? "#288d61" : "#22c55e",
    hover: theme === "light" ? "#227a54" : "#16a34a",
  },
  action: {
    bg: theme === "light" ? "#2976c8" : "#3b82f6",
    hover: theme === "light" ? "#1f5fa8" : "#2563eb",
  },
});

export const getStyleHighlight = (
  theme: Theme,
): {
  colors: Record<
    HighlightKey,
    { bgColor: string; textColor: string; extraStyle?: string }
  >;
  boxStyle: string;
} => ({
  colors: {
    info: {
      bgColor: theme === "light" ? "#e3f2fd" : "#0f2a3a",
      textColor: theme === "light" ? "#0d47a1" : "#38bdf8",
    },
    success: {
      bgColor: theme === "light" ? "#e8f5e9" : "#0f2a1a",
      textColor: theme === "light" ? "#1b5e20" : "#4ade80",
    },
    warning: {
      bgColor: theme === "light" ? "#fff3e0" : "#2a1f0f",
      textColor: theme === "light" ? "#a5590d" : "#fbbf24",
    },
    error: {
      bgColor: theme === "light" ? "#ffebee" : "#2a0f12",
      textColor: theme === "light" ? "#b71c1c" : "#fb7185",
    },
    formula: {
      bgColor: theme === "light" ? "#e8eaf6" : "#141a3a",
      textColor: theme === "light" ? "#1a237e" : "#a5b4fc",
    },
    tip: {
      bgColor: theme === "light" ? "#f3e5f5" : "#2a1230",
      textColor: theme === "light" ? "#4a148c" : "#d8b4fe",
    },
    definition: {
      bgColor: theme === "light" ? "#f3e5f5" : "#2a1230",
      textColor: theme === "light" ? "#4a148c" : "#d8b4fe",
      extraStyle: "border-l-4 pl-4 border-purple-500/50",
    },
  },

  boxStyle: "text-sm font-medium p-2 px-3 rounded-lg my-3",
});

export const Theorems: TheoremType[] = [
  {
    id: "th1",
    category: "Algèbre",
    title: "Midpoint of a segment",
    description:
      "A practical talk on component APIs, accessibility, and shipping faster.",
    image: {
      dataUrl: "/public/assets/imgs/theme1.png",
      name: "theme1.png",
    },
    icon: "/public/assets/imgs/iconTheorem1.png",
    cardColor: "#eaf3de",
    classes: [
      "Baccalauréat - Économie",
      "2ème année - Économie",
      "Baccalauréat - Économie",
    ],
    charCount: 20,
    createdAt: "01/01/2000",
    highlights: [
      { id: 1, type: "info", value: "Hahaha GG brooh" },
      { id: 2, type: "warning", value: "Hahaha GG brooh" },
      { id: 3, type: "definition", value: "Hahaha GG brooh" },
    ],
    tags: ["gg", "broo"],
    wordCount: 20,
    contentHtml:
      "The midpoint theorem states that the midpoint of a segment is the point on the segment that is equidistant from both endpoints. If point M is the midpoint of the segment AB",
    contentText:
      "The midpoint theorem states that the midpoint of a segment is the point on the segment that is equidistant from both endpoints. If point M is the midpoint of the segment AB",
    conclusion: "If point M is the midpoint of the segment AB",
    status: "Published",
    assignments: [
      {
        id: "a1",
        title: "Find the Midpoint of a Line Segment",
        description: "Practice calculating the midpoint using coordinates.",
        difficulty: "Easy",
        estimatedTime: 5,
        type: "drag_drop",
        dueInDays: 4,
        lastOpened: "2026-04-15T10:00:00",
        tasks: [
          {
            id: "t1",
            title: "Define the Midpoint of a Line Segment",
            status: "completed",
            duration: 5,
            xp: 56,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t2",
            title: "Take BC as an axis",
            status: "completed",
            duration: 10,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t3",
            title: "Verify an Equal Distance",
            status: "completed",
            duration: 6,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t4",
            title: "Verify Equal Segments Using the Midpoint",
            status: "completed",
            duration: 5,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
        ],
      },
      {
        id: "a2",
        title: "Apply Midpoint Theorem",
        description: "Solve problems using midpoint properties.",
        difficulty: "Medium",
        estimatedTime: 10,
        type: "proof",
        dueInDays: 3,
        tasks: [
          {
            id: "t1",
            title: "Define the Midpoint of a Line Segment",
            status: "completed",
            duration: 5,
            xp: 56,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t2",
            title: "Take BC as an axis",
            status: "in progress",
            duration: 10,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t3",
            title: "Verify an Equal Distance",
            status: "completed",
            duration: 6,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t4",
            title: "Verify Equal Segments Using the Midpoint",
            status: "not started",
            duration: 5,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
        ],
      },
      {
        id: "a3",
        title: "Prove Equal Segments",
        description: "Use midpoint theorem to prove segment equality.",
        difficulty: "Hard",
        estimatedTime: 15,
        type: "proof",
        dueInDays: 2,
        tasks: [
          {
            id: "t1",
            title: "Define the Midpoint of a Line Segment",
            status: "completed",
            duration: 5,
            xp: 56,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t2",
            title: "Take BC as an axis",
            status: "in progress",
            duration: 10,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t3",
            title: "Verify an Equal Distance",
            status: "in progress",
            duration: 6,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t4",
            title: "Verify Equal Segments Using the Midpoint",
            status: "not started",
            duration: 5,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
        ],
      },
      {
        id: "a4",
        title: "Prove Equal Segments",
        description: "Use midpoint theorem to prove segment equality.",
        difficulty: "Hard",
        estimatedTime: 15,
        type: "proof",
        dueInDays: 2,
        tasks: [
          {
            id: "t1",
            title: "Define the Midpoint of a Line Segment",
            status: "not started",
            duration: 5,
            xp: 56,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t2",
            title: "Take BC as an axis",
            status: "not started",
            duration: 10,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t3",
            title: "Verify an Equal Distance",
            status: "not started",
            duration: 6,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t4",
            title: "Verify Equal Segments Using the Midpoint",
            status: "not started",
            duration: 5,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
        ],
      },
      {
        id: "a5",
        title: "Prove Equal Segments",
        description: "Use midpoint theorem to prove segment equality.",
        difficulty: "Hard",
        estimatedTime: 15,
        type: "proof",
        dueInDays: 2,
        tasks: [
          {
            id: "t1",
            title: "Define the Midpoint of a Line Segment",
            status: "completed",
            duration: 5,
            xp: 56,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t2",
            title: "Take BC as an axis",
            status: "in progress",
            duration: 10,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t3",
            title: "Verify an Equal Distance",
            status: "completed",
            duration: 6,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t4",
            title: "Verify Equal Segments Using the Midpoint",
            status: "not started",
            duration: 5,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
        ],
      },
    ],
  },
  {
    id: "th2",
    category: "Algèbre",
    title: "Collinear Points",
    description:
      "Understand when three or more points lie on the same straight line.",
    image: {
      dataUrl: "/public/assets/imgs/theme2.png",
      name: "theme2.png",
    },
    icon: "/public/assets/imgs/iconTheorem1.png",
    cardColor: "#e1f5ee",
    classes: [],
    charCount: 20,
    createdAt: "01/01/2000",
    highlights: [],
    tags: [],
    wordCount: 20,
    contentHtml:
      "The midpoint theorem states that the midpoint of a segment is the point on the segment that is equidistant from both endpoints. If point M is the midpoint of the segment AB",
    contentText:
      "The midpoint theorem states that the midpoint of a segment is the point on the segment that is equidistant from both endpoints. If point M is the midpoint of the segment AB",
    conclusion: "If point M is the midpoint of the segment AB",
    status: "Draft",
    assignments: [
      {
        id: "a6",
        title: "Identify Angle Bisector",
        description: "Recognize angle bisectors in diagrams.",
        difficulty: "Easy",

        estimatedTime: 5,

        type: "quiz",
        dueInDays: 5,
        tasks: [
          {
            id: "t1",
            title: "Define the Midpoint of a Line Segment",
            status: "completed",
            duration: 5,
            xp: 56,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t2",
            title: "Take BC as an axis",
            status: "in progress",
            duration: 10,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t3",
            title: "Verify an Equal Distance",
            status: "completed",
            duration: 6,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t4",
            title: "Verify Equal Segments Using the Midpoint",
            status: "not started",
            duration: 5,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
        ],
      },
      {
        id: "a7",
        title: "Apply Angle Bisector Theorem",
        description: "Solve ratio problems using the theorem.",
        difficulty: "Medium",
        estimatedTime: 10,
        type: "exercise",
        dueInDays: 6,
        tasks: [
          {
            id: "t1",
            title: "Define the Midpoint of a Line Segment",
            status: "completed",
            duration: 5,
            xp: 56,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t2",
            title: "Take BC as an axis",
            status: "in progress",
            duration: 10,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t3",
            title: "Verify an Equal Distance",
            status: "completed",
            duration: 6,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t4",
            title: "Verify Equal Segments Using the Midpoint",
            status: "not started",
            duration: 5,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
        ],
      },
      {
        id: "a8",
        title: "Advanced Bisector Proofs",
        description: "Prove relationships using angle bisectors.",
        difficulty: "Hard",
        estimatedTime: 15,
        type: "proof",
        dueInDays: 2,
        tasks: [
          {
            id: "t1",
            title: "Define the Midpoint of a Line Segment",
            status: "completed",
            duration: 5,
            xp: 56,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t2",
            title: "Take BC as an axis",
            status: "in progress",
            duration: 10,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t3",
            title: "Verify an Equal Distance",
            status: "completed",
            duration: 6,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t4",
            title: "Verify Equal Segments Using the Midpoint",
            status: "not started",
            duration: 5,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
        ],
      },
      {
        id: "a9",
        title: "Advanced Bisector Proofs",
        description: "Prove relationships using angle bisectors.",
        difficulty: "Hard",
        estimatedTime: 15,
        type: "proof",
        dueInDays: 2,
        tasks: [
          {
            id: "t1",
            title: "Define the Midpoint of a Line Segment",
            status: "completed",
            duration: 5,
            xp: 56,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t2",
            title: "Take BC as an axis",
            status: "in progress",
            duration: 10,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t3",
            title: "Verify an Equal Distance",
            status: "completed",
            duration: 6,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t4",
            title: "Verify Equal Segments Using the Midpoint",
            status: "not started",
            duration: 5,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
        ],
      },
    ],
  },
  {
    id: "th3",
    category: "Algèbre",
    title: "Right Triangle",
    description: "Explore triangles with one 90° angle and their properties",
    image: {
      dataUrl: "/public/assets/imgs/theme3.png",
      name: "theme3.png",
    },
    icon: "/public/assets/imgs/iconTheorem1.png",
    cardColor: "#faece7",
    classes: [],
    charCount: 20,
    createdAt: "01/01/2000",
    highlights: [],
    tags: [],
    wordCount: 20,
    contentHtml:
      "The midpoint theorem states that the midpoint of a segment is the point on the segment that is equidistant from both endpoints. If point M is the midpoint of the segment AB",
    contentText:
      "The midpoint theorem states that the midpoint of a segment is the point on the segment that is equidistant from both endpoints. If point M is the midpoint of the segment AB",
    conclusion: "If point M is the midpoint of the segment AB",
    status: "Published",
    assignments: [
      {
        id: "a10",
        title: "Triangle Congruence Basics",
        description: "Understand SSS, SAS, ASA rules.",
        difficulty: "Easy",

        estimatedTime: 5,

        type: "lesson",
        dueInDays: 7,
        tasks: [
          {
            id: "t1",
            title: "Define the Midpoint of a Line Segment",
            status: "completed",
            duration: 5,
            xp: 56,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t2",
            title: "Take BC as an axis",
            status: "in progress",
            duration: 10,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t3",
            title: "Verify an Equal Distance",
            status: "completed",
            duration: 6,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t4",
            title: "Verify Equal Segments Using the Midpoint",
            status: "not started",
            duration: 5,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
        ],
      },
      {
        id: "a11",
        title: "Solve Congruence Problems",
        description: "Apply congruence rules in exercises. ",
        difficulty: "Medium",
        estimatedTime: 10,
        type: "exercise",
        dueInDays: 5,
        tasks: [
          {
            id: "t1",
            title: "Define the Midpoint of a Line Segment",
            status: "completed",
            duration: 5,
            xp: 56,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t2",
            title: "Take BC as an axis",
            status: "in progress",
            duration: 10,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t3",
            title: "Verify an Equal Distance",
            status: "completed",
            duration: 6,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
          {
            id: "t4",
            title: "Verify Equal Segments Using the Midpoint",
            status: "not started",
            duration: 5,
            sentenceHeader: "Take BC as an axis.",
            problemStatement:
              "Complete the expression to prove that AB = AC and A is the midpoint of [BC], then O is the midpoint of both [AC] and [BD]",
            successMessage:
              "O is the midpoint of both [AC] and [BD] because AB = AC and A, B, C are collinear.",
            failureMessage:
              "Think about midpoint properties in a parallelogram.",
            sentences: "",
            commandes: [
              {
                idCommande: "1",
                labbelCommande: "[BC]",
              },
              {
                idCommande: "2",
                labbelCommande: "O",
              },
              {
                idCommande: "3",
                labbelCommande: "Center",
              },
            ],
            correctAnswers: [],
          },
        ],
      },
    ],
  },
  {
    id: "th4",
    category: "Algèbre",
    title: "Right Triangle",
    description: "Study triangles with angles  and the same properties",
    image: {
      dataUrl: "/public/assets/imgs/theme4.png",
      name: "theme4.png",
    },
    icon: "/public/assets/imgs/iconTheorem1.png",
    cardColor: "#e1f5ee",
    classes: [],
    charCount: 20,
    createdAt: "01/01/2000",
    highlights: [],
    tags: [],
    wordCount: 20,
    contentHtml:
      "The midpoint theorem states that the midpoint of a segment is the point on the segment that is equidistant from both endpoints. If point M is the midpoint of the segment AB",
    contentText:
      "The midpoint theorem states that the midpoint of a segment is the point on the segment that is equidistant from both endpoints. If point M is the midpoint of the segment AB",
    conclusion: "If point M is the midpoint of the segment AB",
    status: "Published",
  },
  {
    id: "th5",
    category: "Algèbre",
    title: "Right Triangle",
    description: "Study triangles with two equal thes and equal base angles",
    image: {
      dataUrl: "/public/assets/imgs/theme5.png",
      name: "theme5.png",
    },
    icon: "/public/assets/imgs/iconTheorem1.png",
    cardColor: "#e6f1fb",
    classes: [],
    charCount: 20,
    createdAt: "01/01/2000",
    highlights: [],
    tags: [],
    wordCount: 20,
    contentHtml:
      "The midpoint theorem states that the midpoint of a segment is the point on the segment that is equidistant from both endpoints. If point M is the midpoint of the segment AB",
    contentText:
      "The midpoint theorem states that the midpoint of a segment is the point on the segment that is equidistant from both endpoints. If point M is the midpoint of the segment AB",
    conclusion: "If point M is the midpoint of the segment AB",
    status: "Archived",
  },
  {
    id: "th6",
    category: "Algèbre",
    title: "Right Triangle",
    description:
      "all sides and angles are equal in this perfectly balanced triangle.",
    image: {
      dataUrl: "/public/assets/imgs/theme6.png",
      name: "theme6.png",
    },
    icon: "/public/assets/imgs/iconTheorem1.png",
    cardColor: "#faeeda",
    classes: [],
    charCount: 20,
    createdAt: "01/01/2000",
    highlights: [],
    tags: [],
    wordCount: 20,
    contentHtml:
      "The midpoint theorem states that the midpoint of a segment is the point on the segment that is equidistant from both endpoints. If point M is the midpoint of the segment AB",
    contentText:
      "The midpoint theorem states that the midpoint of a segment is the point on the segment that is equidistant from both endpoints. If point M is the midpoint of the segment AB",
    conclusion: "If point M is the midpoint of the segment AB",
    status: "Published",
  },
];
