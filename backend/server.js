const express = require('express')
const app = express()
const cors = require('cors')
const connectDB = require('./db/db.js')
const bookModel = require('./models/bookModels.js')
//Middlewares
app.use(express.json())
app.use(cors())
connectDB()
//Routes
//Adding books to library/returning
app.post('/add',async (req,res)=>{
    const {book_name,author} = req.body
    const newBook = await bookModel({book_name,author})
    await newBook.save()
    res.status(201).json({
        message:"Book added to your library...",
        newBook
    })
    console.log('Book added to library')
})
//getting list of all books
app.get('/get-all',async (req,res)=>{
    const result = await bookModel.find()
    res.status(200).json({
        message:"List of all books in your Library",
        result
    })
})
//Search books
app.get('/search',async (req,res)=>{
    const {book_name,author} = req.query
    const book = await bookModel.findOne({book_name})
    if(book){
        res.status(200).json({
            message: "Book found....",
            book
        })
    }else{
        res.json({
            message:"Book not found in database..."
        })
    }
})
//Delete Books
app.delete('/delete',(req,res)=>{
    console.log(`Deleted book: ${req.body}`)
})
app.listen(3000,()=>{
    console.log("Server connected to PORT 3000")
})