import type {Achievement} from "../types/Achievement";

export const achievements: Achievement[] = [
    {
        id: 1,
        title: "React Developer Certification",
        description: "Earned a certification for completing the React Developer course.",
        category: "Certification",
        dateEarned: "2023-05-15"
    },
    {
        id: 2,
        title: "Completed Personal Portfolio Project",
        description: "Successfully built and deployed a personal portfolio website.",
        category: "Project",
        dateEarned: "2023-06-20"
    },
    {
        id: 3,
        title: "Reached 1000 GitHub Stars",
        description: "Achieved a milestone of receiving 1000 stars on GitHub for open-source contributions.",
        category: "Milestone",
        dateEarned: "2023-07-10"
    }
];
export default achievements;