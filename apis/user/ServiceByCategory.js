const connectDB = require("../../db/connections")

let ServiceByCategory = async (req, res)=>{
    let db = await connectDB();
    let collection = db.collection("service_categories");
    let servicebycategory = await collection.find({}).toArray();
    return res.status(200).send({success:true, message:servicebycategory})
}

module.exports = {ServiceByCategory}