import mongoose from "mongoose";

const bookstoreSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },

    author: {
        type: String,
        required: true,
    },

    price: {
        type: Number,
        required: true
    },
    isbn: {
        unique: true,
        required: true,
        type: String
    },
    publishedDate: {
        type: String,
        required: true
       
    }
})


const bookmodel = mongoose.model('books', bookstoreSchema)

export default bookmodel