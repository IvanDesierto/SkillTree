export interface KnowledgeItem {
    id: number;
    title: string;
    description: string;
    category: "Skill" | "Roadmap" | "Achievement";
    link: string;
}   

