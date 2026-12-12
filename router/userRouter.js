import express from 'express'
import { createUser, getAllUsers, updateUser } from '../controllers/userController.js';
const router = express.Router()
router.get('/', getAllUsers)
router.post('/', createUser)
router.put('/:id',updateUser)


export default router