import type { Request, Response } from "express";
import { createPaymentSchema } from "../validations/payment.validation.js";
import * as paymentService from "../services/payment.service.js";

function sendError(res: Response, err: unknown) {
    const error = err as { status?: number; message?: string };
    res.status(error.status || 500).json({ error: error.message || "Internal Server Error" });
}

export async function create(req: Request, res: Response): Promise<void> {
    const result = createPaymentSchema.safeParse(req.body);

    if (!result.success) {
        res.status(400).json({ error: result.error.flatten().fieldErrors });
        return;
    }

    try {
        const payment = await paymentService.create(req.user!.userId, result.data, req.file);
        res.status(201).json(payment);
    } catch (err) {
        sendError(res, err);
    }
}

export async function list(req: Request, res: Response): Promise<void> {
    const subscriptionId = Number(req.query.subscriptionId);

    if (!Number.isInteger(subscriptionId) || subscriptionId <= 0) {
        res.status(400).json({ error: "Invalid subscription id" });
        return;
    }

    try {
        const payments = await paymentService.list(req.user!.userId, subscriptionId);
        res.json(payments);
    } catch (err) {
        sendError(res, err);
    }
}

export async function approve(req: Request, res: Response): Promise<void> {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({ error: "Invalid payment id" });
        return;
    }

    try {
        const payment = await paymentService.approve(req.user!.userId, id);
        res.json(payment);
    } catch (err) {
        sendError(res, err);
    }
}

export async function remove(req: Request, res: Response): Promise<void> {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({ error: "Invalid payment id" });
        return;
    }

    try {
        await paymentService.remove(req.user!.userId, id);
        res.status(204).send();
    } catch (err) {
        sendError(res, err);
    }
}

export async function receipt(req: Request, res: Response): Promise<void> {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({ error: "Invalid payment id" });
        return;
    }

    try {
        const receipt = await paymentService.getReceipt(req.user!.userId, id);
        res.type(receipt.mimeType);
        res.sendFile(receipt.absolutePath);
    } catch (err) {
        sendError(res, err);
    }
}
