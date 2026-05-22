import bookmodel from "../models/bookstoreschema.js";

async function addbooks(req, res){
    
    const {title, author, price, isbn, publishedDate} = req.body;

    try{
    console.log('addbooks body:', req.body)
    if(!title || !author || !price || !isbn || !publishedDate){
        return res.status(400).json({error: "All fields are required"});
    }

    if(price <= 0){
        return res.status(400).json({error: "Price must be greater than zero"}) 
    }

    //book is created
    const book = await new bookmodel({
        title,
        author, 
        price,
        isbn,
        publishedDate
    }) 

    if(book){
    //book is saved in database
        await book.save()
        res.status(201).json({message: "Book added successfully", book})
    }else{
        res.status(400).json({error: "Failed to add book"})
    }
    }catch(error){
        console.error("Error adding book:", error.message)
        res.status(500).json({error: error.message})
    }
}

async function showbooks(req, res) {
    try {
        const books = await bookmodel.find();

        return res.status(200).json({
            data: books,
            status: 200,
            message: "All books are shown"
        });
    } catch (error) {
        console.error("Error fetching books:", error.message);
        return res.status(500).json({
            error: error.message
        });
    }
}

async function showspecificbook(req, res) {
    const { id } = req.params;

    try {
        const book = await bookmodel.findById(id);

        if (!book) {
            return res.status(404).json({
                status: 404,
                message: "Book not found"
            });
        }

        return res.status(200).json({
            status: 200,
            data: book,
            message: "Book found"
        });
    } catch (error) {
        console.error("Error fetching book:", error.message);
        return res.status(500).json({
            status: 500,
            message: error.message
        });
    }
}

async function updatebooks(req, res) {
    const { id } = req.params;
    const { title, author, price, isbn, publishedDate } = req.body;

    try {
        const book = await bookmodel.findById(id);

        if (!book) {
            return res.status(404).json({
                status: 404,
                message: "Book not found"
            });
        }

        if (title !== undefined) book.title = title;
        if (author !== undefined) book.author = author;
        if (price !== undefined) {
            if (price <= 0) {
                return res.status(400).json({
                    status: 400,
                    message: "Price must be greater than zero"
                });
            }
            book.price = price;
        }
        if (isbn !== undefined) book.isbn = isbn;
        if (publishedDate !== undefined) book.publishedDate = publishedDate;

        await book.save();

        return res.status(200).json({
            status: 200,
            message: "Book updated successfully",
            data: book
        });
    } catch (error) {
        console.error("Error updating book:", error.message);
        return res.status(500).json({
            status: 500,
            message: error.message
        });
    }
}

async function deletebooks(req, res) {
    const { id } = req.params;

    try {
        const book = await bookmodel.findByIdAndDelete(id);

        if (!book) {
            return res.status(404).json({
                status: 404,
                message: "Book not found"
            });
        }

        return res.status(200).json({
            status: 200,
            message: "Book deleted successfully"
        });
    } catch (error) {
        console.error("Error deleting book:", error.message);
        return res.status(500).json({
            status: 500,
            message: error.message
        });
    }
}

export {addbooks, showbooks, showspecificbook, updatebooks, deletebooks}
