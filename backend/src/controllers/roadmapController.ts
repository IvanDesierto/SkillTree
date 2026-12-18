
import type { Request, Response } from "express";
import type { Roadmap } from "../types/roadmap.js";

export function getRoadmaps(req: Request, res: Response) {
    const roadmaps: Roadmap[] = [
        {
            id: 1,
            title: "Frontend Development",
            description: "Learn the fundamentals of frontend development including HTML, CSS, and JavaScript."
        },
        {
            id: 2,
            title: "Backend Development",
            description: "Master backend development with Node.js, Express, and databases."
        }
    ];

    res.json(roadmaps);
}
