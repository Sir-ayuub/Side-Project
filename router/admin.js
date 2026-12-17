import express from 'express'
import { protect } from '../middleware/protect';
import { authorize } from '../middleware/authorize';
const router = express.Router()

router.get('/dashboard', protect, authorize('admin'),(req,res) => {
    res.json({
        message : `Welcome to the admin dashboard ${req.user.name}`
    })
})

export default router