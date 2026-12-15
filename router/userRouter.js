import express from 'express'
import { createUser, deleteUser, getAllUsers, updateUser, uploadImage } from '../controllers/userController.js';
import { upload } from '../middleware/upload.js';
const router = express.Router()
router.get('/', getAllUsers)
router.post('/', createUser)
router.put('/:id',updateUser)
router.delete('/:id',deleteUser)
router.post('/:id/profile',upload.single('file'), uploadImage )


export default router