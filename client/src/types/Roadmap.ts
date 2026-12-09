export interface Skill{
    id: number;
    name: string;
    status: "Not Started" | "In Progress" | "Completed";
}

export interface Roadmap{
    id: number;
    title: string;
    description: string;
    skills: Skill[];
}