import { Router } from "express";
import * as commentService from './comment.service.js'

const router = Router();
router.post('/createComments' , commentService.createComments)
router.patch('/:commentId' , commentService.updateComment)
router.post('/findOrCreate' , commentService.findOrCreateComment)
router.get('/' , commentService.searchComments)
router.get('/getPostComments/:postId' , commentService.getNewestComments)
router.get('/getCommentDetails/:id' , commentService.getCommentDetails)

export default router;
