import express from 'express'
import { login, register } from '../controllers/Auth.js';
import { addService } from '../controllers/service.js';
import { protect } from '../middleware/protect.js';

const router = express.Router()
router.post('/register', register)
router.post('/register', register)
router.post('/login', login)
router.post('/service/:id', protect,  addService)
export default router