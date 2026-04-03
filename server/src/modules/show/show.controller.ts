import { Request, Response } from "express";
import {
    createShowService,
    getShowsService,
    getShowByIdService,
} from "./show.service";
import { createShowSchema } from "../../zod/show.validation";
import { Show } from "./show.model";

export const createShow = async (req: Request, res: Response) => {
    try {
        const parsed = createShowSchema.parse(req.body);
        
        const show = await createShowService(parsed);

        res.status(201).json({
            success: true,
            data: show,
        });
    } catch (err: any) {
        res.status(400).json({
            success: false,
            message: err.message,
        });
    }
};

export const getShows = async (_: Request, res: Response) => {
    const shows = await getShowsService();

    res.json({
        success: true,
        data: shows,
    });
};

export const getShowById = async (req: Request, res: Response) => {
    const show = await getShowByIdService(req.params.id as string);

    if (!show) {
        return res.status(404).json({ message: "Show not found" });
    }

    res.json({
        success: true,
        data: show,
    });
};