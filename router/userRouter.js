import express from 'express'
import { login, register } from '../controllers/Auth.js';

const router = express.Router()
router.get('/', register)
router.post('/', login)
export default router