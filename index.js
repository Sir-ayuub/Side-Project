import express from 'express'
const app = express();
import userRouter  from './router/userRouter.js'
import admin from './router/admin.js'
import dotenv from 'dotenv';
dotenv.config();
app.use(express.json());
const Port = 5000;


app.use('/auth',userRouter)
app.use('/services',userRouter)
app.use('/profile',admin)


app.listen(Port, () => {
  console.log(`Server running successfully Port: ${Port}`);
});
