import { Router } from "express";
import * as userService from './user.service.js'

const router = Router();
router.post('/signup' , userService.createUser)
router.put('/:id' , userService.upsertUser)
router.get('/getByEmail', userService.getUserByEmail)
router.get('/:id', userService.getUserById)

export default router;