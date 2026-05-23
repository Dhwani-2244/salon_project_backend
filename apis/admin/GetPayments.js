const connectDB = require("../../db/connections")

let GetPayments = async(req, res)=>{
    let db = await connectDB();
    let collection = db.collection("payments");
    let payments = await collection.find({}).toArray();
    return res.status(200).send({success:true, message:"payments fetched", payments})
}
module.exports = {GetPayments}