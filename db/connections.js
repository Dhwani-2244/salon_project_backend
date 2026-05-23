require("dotenv").config();
let {MongoClient} = require("mongodb")
let url = process.env.MONGODB_URL

let connectDB = async ()=>{
    let client = await MongoClient.connect(url)
    let db = client.db("salon_platform");
    console.log("DB CONNECTED");
    return db;
}

module.exports = connectDB;