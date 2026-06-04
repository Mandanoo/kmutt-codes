import 'dotenv/config';
import express, { Request, Response } from 'express';
import { z, ZodError } from 'zod';
import morgan from 'morgan';
import prisma from './lib/prisma.js';

const app = express();
const PORT = process.env.PORT;
if (!PORT) throw new Error('PORT is not in the .env file');

const userSchema = z.object({
  email: z.email(),
  username: z.string().min(1, "Name must be more than 1 character")
});

const postSchema = z.object({
  title: z.string().min(3, "title must be at least 3 characters"),
  content: z.string().min(3, "content must be at least 3 characters"),
  authorId: z.string(),
  published: z.boolean().optional()
});

app.use(express.json());
app.use(morgan('dev'));

app.post("/users", async (req: Request, res: Response) => {
  try {
  const { email, username } = userSchema.parse(req.body);

  const newUser = await prisma.user.create({
    data: { email, username },
  });

  res.status(201).json(newUser);
  
  } catch (error) {
    console.log(error);
    if(error instanceof ZodError) {
      return res.status(400).json(error.issues);
    }
    res.status(500).json({ message: "Failed to create user."});
  }
});

app.get('/users', async(req: Request, res: Response) => {
  const user = await prisma.user.findMany({
    select: {
      id: true,
      email: true,
      username: true,
      _count: {
        select: {
          posts: true
        }
      }
    }
  });

  res.status(200).json(user);
});

app.get("/users/totalpub", async (_req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        username: true,
        _count: {
          select: {
            posts: {
              where: {
                published: true
              }
            }
          }
        }
      }
    });

    res.status(200).json(users);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to get published post counts." });
  }
});

app.get("/users/top", async (_req: Request, res: Response) => {
  try {
    const topUser = await prisma.user.findFirst({
      orderBy: {
        posts: {
          _count: "desc"
        }
      },
      select: {
        id: true,
        email: true,
        username: true,
        _count: {
          select: {
            posts: true
          }
        }
      }
    });

    if (!topUser) {
      return res.status(404).json({ message: "No users found." });
    }

    res.status(200).json(topUser);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to get top author." });
  }
});


app.get("/users/:id", async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const user = await prisma.user.findUnique({
      where: { id },
      include: { posts: true }
    });

    if(!user) {
    return res.status(404).json({ message: "User with that id does not exist."});
    }
    res.status(200).json(user);
  } catch (error) {
    console.log(error);
    res.status(500).json({message: "Failed to get user with that id."});
  }
});

app.patch("/posts/:id/publish", async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const post = await prisma.post.update({
      where: { id },
      data: { published: true}
    });

    res.status(200).json(post);
  } catch (error){
    console.log(error);
    res.status(500).json({message: "Failed to publish post."});
  }
});

app.delete("/users/:id", async (req: Request, res: Response) => {
  try {
  const id = String(req.params.id);
  const deletedUser = await prisma.user.delete({
    where: { id }
  });

  res.status(200).json(deletedUser);
  } catch (error) {
    console.log(error);
    res.status(500).json({message: "Failed to delete user."});
  }
});

app.get('/', (_req: Request, res: Response) => {
  res.json({ message: 'adorex app running' });
});


app.get('/health', async (_req: Request, res: Response) => {
  const users = await prisma.user.findMany();
  res.json({ ok: true, data: users });
});

app.post("/posts", async (req: Request, res: Response) => {
  try {
  const { title, content, authorId, published} = postSchema.parse(req.body);
  const newPost = await prisma.post.create({
    data: { title, content, authorId, published },
  });

  res.status(201).json(newPost);

  } catch (error) {
    console.log(error);
    if(error instanceof ZodError) {
      return res.status(400).json(error.issues);
    }
    res.status(500).json({message: "Failed to create post."});
  }
});

app.get("/posts", async (req: Request, res: Response) => {
  const posts = await prisma.post.findMany({
    where: {published: true},
    include: { author: true },
    skip: 0,
    take: 5,
  });

  res.status(200).json(posts);
});

app.get("/posts/search/:keyword", async (req: Request, res: Response) => {
  try {
    const keyword = String(req.params.keyword);

    const posts = await prisma.post.findMany({
      where: {
        title: {
          contains: keyword
        }
      }
    });

    res.status(200).json(posts);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Failed to search posts." });
  }
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
