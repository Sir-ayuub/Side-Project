import express from 'express'
const app = express();
import userRouter  from './router/userRouter.js'
app.use(express.json());
const Port = 5000;


app.use('/users',userRouter)
app.use('/uploads', express.static('uploads'))
app.listen(Port, () => {
  console.log(`Server running successfully Port ${Port}`);
});
