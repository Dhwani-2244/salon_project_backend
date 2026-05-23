const connectDB = require("../../db/connections")

let GetInquiries = async (req, res)=>{
    let db = await connectDB();
    let collection = db.collection("general_inquiries");
    let inquiries = await collection.find({}).toArray();
    return res.status(200).send({success:true, message:"ALL INQUIRIES FETCHED SUCCESSFUL.",inquiries} )
}
module.exports = {GetInquiries}