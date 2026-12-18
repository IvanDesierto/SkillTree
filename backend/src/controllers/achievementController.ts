import type { Request, Response } from "express";
import type { Achievement } from "../types/achievement.js";

export function getAchievements(req: Request, res: Response) {
    const achievements: Achievement[] = [
        {
            id: 1,
            title: "First Commit",
            category: "Version Control",
            description: "Made the first commit to a Git repository.",
            dateEarned: "2023-01-15"
        },
        {   
            id: 2,
            title: "Bug Squasher",
            category: "Debugging",
            description: "Fixed your first bug in the codebase.",
            dateEarned: "2023-02-20"
        }
    ];
    res.json(achievements);
}