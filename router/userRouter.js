import express from 'express'
import { createUser, deleteUser, getAllUsers, updateUser, uploadImage } from '../controllers/userController.js';

const router = express.Router()
router.get('/', getAllUsers)
router.post('/', createUser)
router.put('/:id',updateUser)
router.delete('/:id',deleteUser)
export default router