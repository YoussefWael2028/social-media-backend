import { Request, Response, NextFunction } from 'express';
import {Post} from '../../DB/models/post.model.js';

/* ================= CREATE POST ================= */
export const createPost = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { content } = req.body;

    // @ts-ignore
    const post = new Post({ content, createdBy: req.user!.userId });
    await post.save();

    res.status(201).json({ message: 'Post created', post });
  } catch (err) {
    next(err);
  }
};

/* ================= GET ALL POSTS ================= */
export const getPosts = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const posts = await Post.find().populate('createdBy', 'name email');
    res.json(posts);
  } catch (err) {
    next(err);
  }
};

/* ================= UPDATE POST ================= */
export const updatePost = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { postId } = req.params;
    const { content } = req.body;

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    // @ts-ignore
    if (post.createdBy.toString() !== req.user!.userId) {
      return res.status(403).json({ message: 'Not allowed' });
    }

    post.content = content;
    await post.save();

    res.json({ message: 'Post updated', post });
  } catch (err) {
    next(err);
  }
};

/* ================= DELETE POST ================= */
export const deletePost = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { postId } = req.params;
    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    // @ts-ignore
    if (post.createdBy.toString() !== req.user!.userId) {
      return res.status(403).json({ message: 'Not allowed' });
    }

     await Post.deleteOne({ _id: postId });
    res.json({ message: 'Post deleted' });
  } catch (err) {
    next(err);
  }
};
