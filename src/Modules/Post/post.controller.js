import { Router } from "express";
import * as postService from './post.service.js'

const router = Router();

router.post('/createPost', postService.createPost)
router.delete('/:postId' , postService.deletePost)
router.get('/details' , postService.getPostDetails)
router.get('/comment-count' , postService.getPostsWithCommentCount)

export default router;