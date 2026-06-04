import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"; 
import { prisma } from "../db";
import { registerSchema, loginSchema } from "../schemas/authSchemas";


export async function register(req: Request, res: Response) {
  // Step 1 — validate the request body against the schema
  const result = registerSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({ message: "Validation error" });
    return;
  }

  const { username, student_id, email, password, role } = result.data;

  // Step 2 — check if a user already exists with the same email, username, or student ID
  const existing = await prisma.user.findFirst({
    where: { OR: [{ email }, { username }, { student_id }] },
  });

  // Step 3 — if a match is found, reject the request
  if (existing) {
    res.status(409).json({ message: "Email, username, or student ID already in use" });
    return;
  }

  // Step 4 — hash the password before saving
  const hashedPassword = await bcrypt.hash(password, 10);

  // Step 5 — create the user in the database
  const user = await prisma.user.create({
    data: { username, student_id, email, password: hashedPassword, role },
  });

  // Step 6 — respond with the new user (never include the password)
  res.status(201).json({
    id: user.id,
    username: user.username,
    student_id: user.student_id,
    email: user.email,
    role: user.role,
  });
}

export async function login(req: Request, res: Response) {
   // Step 1 — validate the request body
  const result = loginSchema.safeParse(req.body);

  if (!result.success) {
    res.status(400).json({ message: "Validation error" });
    return;
  }

  const { email, password } = result.data;

  // Step 2 — find the user by email
  const user = await prisma.user.findUnique({ where: { email } });

  // Step 3 — if no user found or password does not match, reject
  if (!user || !(await bcrypt.compare(password, user.password))) {
    res.status(401).json({ message: "Invalid email or password" });
    return;
  }

  // Step 4 — sign a JWT with the user's identity
  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET!,
    { expiresIn: "7d" }
  );

  // Step 5 — send the token as an HTTP-only cookie
  res.cookie("token", token, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  // Step 6 — respond with the user (never include the password)
  res.json({
    id: user.id,
    username: user.username,
    student_id: user.student_id,
    email: user.email,
    role: user.role,
  });
}

export function logout(_req: Request, res: Response) {
  res.clearCookie("token");
  res.json({ message: "Logged out successfully" });
}

export async function getMe(req: Request, res: Response) {
  // req.user was attached by the authenticate middleware
  const user = await prisma.user.findUnique({ where: { id: req.user!.id } });

  if (!user) {
    res.status(404).json({ message: "User not found" });
    return;
  }

  res.json({
    id: user.id,
    username: user.username,
    student_id: user.student_id,
    email: user.email,
    role: user.role,
  });
}
