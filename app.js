import express from "express"
import dotenv from "dotenv"
import connectDB from "./db/db.js"
import cors from "cors";

dotenv.config({path: './.env'})

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
    origin:process.env.CORS_ORIGIN
}))

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB()
    .then(() => {
        console.log("Database connection successful");
    })
    .catch((error) => {
        console.log("Database connection failed", error);
    });

app.get('/', (req, res) => {
    res.send('Welcome to Bookstore API');
});

// Routes
import {userRouter} from './routes/routes.js';
app.use('/books', userRouter);



app.listen(PORT, () => {
    console.log(`Server is listening on ${PORT}`);
});



