const { ObjectId } = require("mongodb");
const connectDB = require("../../db/connections")

let MyBooking = async (req, res)=>{
    let db = await connectDB();
    let collection = db.collection("bookings")
    let bookings = await collection.findOne({user_id:ObjectId.createFromHexString(req.user.id)})

    if (bookings.length===0) {
        return res.status(400).send({success:false, message:"No Booking found"})
    }

    return res.status(200).send({success:true, message:"Booking Fetched Successful", bookings})

}

module.exports = {MyBooking}