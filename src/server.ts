import express from 'express';
import { connectDB } from './config/db.js';
import { gpaRouter } from './routes/gpa.routes.js';
import { userRouter } from './routes/user.routes.js';

const app = express();
const PORT = process.env.PORT || 3000;


app.use('/projects', userRouter)
app.use('/gpa', gpaRouter)

connectDB().then(()=>{
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    })
});