const mongoose = require('mongoose')

const bookSchema = new mongoose.Schema({
    book_name:{type:String,required:true},
    author:{type:String,require:true},
}
)

const bookModel = new mongoose.model('books',bookSchema)
module.exports = bookModel