import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import { gpaRouter } from './routes/gpa.routes.js';
import { userRouter } from './routes/user.routes.js';
import cors from 'cors';


const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json())

app.use(cors())

app.use('/user', userRouter)
app.use('/gpa', gpaRouter)

dotenv.config();

connectDB().then(()=>{
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    })
});