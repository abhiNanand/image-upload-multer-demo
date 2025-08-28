import express ,{Request, Response} from 'express';
import userRouter from './Routes/user.route';
import mongoose from 'mongoose';
import path from 'path';
import cors from 'cors';
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
    res.send('Hello, World!');
});
mongoose.connect('mongodb://localhost:27017/uploadImageDB');

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/user', userRouter);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});