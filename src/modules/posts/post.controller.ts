import { Router } from 'express';
import {
  createPost,
  getPosts,
  updatePost,
  deletePost,
} from './post.service.js';
import { authMiddleware } from '../../middleware/auth.middleware.js';

const postRouter = Router();
postRouter.post('/', authMiddleware, createPost);
postRouter.get('/', authMiddleware, getPosts);
postRouter.put('/:postId', authMiddleware, updatePost);
postRouter.delete('/:postId', authMiddleware, deletePost);

export default postRouter;
