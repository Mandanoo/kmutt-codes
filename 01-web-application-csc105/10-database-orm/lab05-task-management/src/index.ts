import express, { Request, Response } from 'express';
import morgan from 'morgan';
import 'dotenv/config';
import prisma from './lib/prisma.js';
import { z, ZodError } from 'zod';

const app = express();

app.use(morgan('dev'));
app.use(express.json());

const PORT = process.env.PORT;
if (!PORT) throw new Error('PORT is missing in your env file');

const userSchema = z.object({
  email: z.string().email(),
  firstName: z.string(),
  lastName: z.string(),
});

const partialUser = userSchema.partial();

const todoSchema = z.object({
  title: z.string().min(3),
});

const todoStatusSchema = z.object({
  completed: z.boolean(),
});

app.post("/users", async (req: Request, res: Response) => {
  try {
    const data = userSchema.parse(req.body);
    const user = await prisma.user.create({ data });
    res.status(201).json(user);
  } catch (error) {
    if(error instanceof ZodError) {
      res.status(400).json({ error: error.issues });
      return;
    }

    res.status(500).json({ error: "Internal server error" });
  }
});

app.get("/users", async (req: Request, res: Response) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

app.patch("/users/:id", async(req: Request, res: Response) => {
  try {
    const data = partialUser.parse(req.body);
    const id = String(req.params.id)

    const user = await prisma.user.update({
      where: { id },
      data,
    });

    res.json(user);
  } catch (error) {
    if(error instanceof ZodError) {
      res.status(400).json({ error: error.issues });
      return;
    }

    res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/todos", async (req: Request, res: Response) => {
  try {
    const data = todoSchema.parse(req.body);
    const todo = await prisma.todo.create({ data });
    res.status(201).json(todo);
  } catch (error) {
    if(error instanceof ZodError) {
      res.status(400).json({ error: error.issues });
      return;
    }

    res.status(500).json({ error: "Internal server error" });
  }
});

app.get("/todos/completed", async (req: Request, res: Response) => {
  const todos = await prisma.todo.findMany({
    where: {
      completed: true,
    },
  });

  res.json(todos);
});

app.delete("/todos/completed", async (req: Request, res: Response) => {
  const result = await prisma.todo.deleteMany({
    where: {
      completed: true,
    },
  });

  res.json(result);
});

app.get("/todos", async (req: Request, res: Response) => {
  const todos = await prisma.todo.findMany();
  res.json(todos);
});



app.patch("/todos/:id", async (req: Request,   res: Response) => {
  try {
    const data = todoStatusSchema.parse(req.body);
    const id = String(req.params.id)
    const todo = await prisma.todo.update({
      where: { id },
      data,
    });
    res.json(todo);
  } catch (error) {
    if (error instanceof ZodError) {
      res.status(400).json({ error: error.issues });
      return;
    }

    res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/todos/:id/toggle", async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);

    const todo = await prisma.todo.findUnique({
      where: { id },
    });

    if(!todo) {
      res.status(404).json({ error: "Todo not found" });
      return;
    }

    const updatedTodo = await prisma.todo.update({
      where: { id },
      data: {
        completed: !todo.completed,
      },
    });

    res.json(updatedTodo);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});


app.delete("/todos/:id", async (req: Request, res: Response) => {
    try { 
      const id = String(req.params.id)
      const todo = await prisma.todo.delete({
      where: { id },
    });

    res.json(todo);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});