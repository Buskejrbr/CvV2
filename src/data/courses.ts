export type LearningStatus = "completed" | "ongoing" | "renew" | "evaluation";

export const learningGroups = [
  {
    id: "academic",
    items: [{ id: "ads", status: "ongoing" }],
  },
  {
    id: "courses",
    items: [
      { id: "dotnet", status: "renew" },
      { id: "python", status: "renew" },
      { id: "pythonData", status: "completed" },
      { id: "dataScience", status: "evaluation" },
    ],
  },
  {
    id: "practice",
    items: [{ id: "cloudDeploy", status: "ongoing" }],
  },
] as const;
