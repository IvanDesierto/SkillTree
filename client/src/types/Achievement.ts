export interface Achievement {
    id: number;
    title: string;
    description: string;
    category: "Project" | "Certification" | "Milestone";
    dateEarned: string; // ISO date string
}   