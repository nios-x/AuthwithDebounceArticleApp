import express from 'express';
import { verifyToken } from './middlewares/auth.js';
import { User } from './models/User.js';
import { Article } from './models/Article.js';
import cors from "cors";
import jwt from "jsonwebtoken";
import { getConnection } from './utils/db.js';
import cookieParser from "cookie-parser";
const app = express();
const port = 3000;
const JWT_SECRET = process.env.JWT_SECRET || "super-secret-key";
app.use(express.json());
app.use(cors({ origin: true, credentials: true }));
app.use(cookieParser());
await getConnection();
app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                status: "failed",
                message: "email and password are required",
            });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({
                status: "failed",
                message: "Invalid email or password",
            });
        }
        if (user.password !== password) {
            return res.status(401).json({
                status: "failed",
                message: "Invalid email or password",
            });
        }
        const token = jwt.sign({
            userId: user._id,
            email: user.email,
        }, JWT_SECRET, {
            expiresIn: "7d",
        });
        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });
        return res.status(200).json({
            status: "success",
            token,
            user: {
                id: user._id,
                email: user.email,
            },
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            status: "failed",
            message: "Internal server error",
        });
    }
});
app.post("/api/create", async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                status: "failed",
                message: "email and password are required",
            });
        }
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({
                status: "failed",
                message: "Username already exists",
            });
        }
        const user = new User({
            email,
            password,
        });
        await user.save();
        return res.status(201).json({
            status: "success",
        });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            status: "failed",
            message: "Internal server error",
        });
    }
});
app.post('/api/articles', verifyToken, async (req, res) => {
    try {
        const { title, content, authorEmail } = req.body;
        if (!title || !content || !authorEmail) {
            return res.status(400).json({
                status: 'failed',
                message: 'title, content and authorEmail are required',
            });
        }
        const author = await User.findOne({ email: authorEmail });
        if (!author) {
            return res.status(400).json({
                status: 'failed',
                message: 'Author account not found. Please create an account first.',
            });
        }
        const article = new Article({
            title,
            content,
            author: author._id,
            published: true,
            publishedAt: new Date(),
        });
        await article.save();
        return res.status(201).json({ status: 'success', article });
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            status: 'failed',
            message: 'Internal server error',
        });
    }
});
app.get('/api/articles', verifyToken, async (req, res) => {
    const q = req.query.q;
    try {
        const filter = { published: true };
        if (q) {
            filter.$or = [
                { title: { $regex: q, $options: 'i' } },
                { content: { $regex: q, $options: 'i' } },
            ];
        }
        const articles = await Article.find(filter);
        return res.status(200).json(articles.map((article) => ({
            _id: article._id,
            title: article.title,
            content: article.content,
            authorEmail: article.author?.email || 'unknown',
            publishedAt: article.publishedAt,
            createdAt: article.createdAt,
        })));
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({
            status: 'failed',
            message: 'Internal server error',
        });
    }
});
app.get('/', (req, res) => {
    res.send('Hello World!');
});
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
