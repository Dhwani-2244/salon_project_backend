const connectDB = require("../../db/connections")

let GetBooking = async(req, res)=>{
    let db= await connectDB();
    let collection = db.collection("bookings");
    let bookings = await collection.find({}).toArray();
    return res.status(200).send({success:true, message:"Booking Fetched Successful", bookings})
}
module.exports ={GetBooking}