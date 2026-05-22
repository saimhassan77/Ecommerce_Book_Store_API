import express from "express"
import {userRouter} from './routes/routes.js'
import dotenv from "dotenv"
dotenv.config({path: './.env'})
import connectDB from "./db/db.js"

const app = express();
const PORT = process.env.PORT || 3000;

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

app.use('/books', userRouter);

app.listen(PORT, () => {
    console.log(`Server is listening on ${PORT}`);
});



