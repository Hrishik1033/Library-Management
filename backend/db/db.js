const mongoose = require('mongoose')
const MONGO_URI = "mongodb://yt:Hrishik1234@ac-gudffew-shard-00-00.rw2k0nc.mongodb.net:27017,ac-gudffew-shard-00-01.rw2k0nc.mongodb.net:27017,ac-gudffew-shard-00-02.rw2k0nc.mongodb.net:27017/BookManagement?replicaSet=atlas-14eete-shard-0&ssl=true&authSource=admin"

async function connectDB(){
    await mongoose.connect(MONGO_URI)
    console.log('Database connected...')
}
module.exports = connectDB