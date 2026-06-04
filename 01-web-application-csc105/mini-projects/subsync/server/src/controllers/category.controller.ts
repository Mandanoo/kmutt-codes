import type { Request, Response } from "express";
import * as categoryService from '../services/category.service.js';

export async function getAll(_req: Request, res: Response): Promise<void> {
    try {
        const categories = await categoryService.getAll();
        res.json(categories);
    } catch (err) {
        const error = err as { status?: number; message?: string };
        res.status(error.status || 500).json({ error: error.message || 'Internal Server Error'});
    }
}