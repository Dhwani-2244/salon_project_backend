const { ObjectId } = require("mongodb");
const connectDB = require("../../db/connections")

let UpdateBooking = async(req, res)=>{
 let db = await connectDB();
 let collection = db.collection("bookings");
 let {booking_id, booking_status, time_slot} = req.body;
 
 if (!booking_id) {
    return res.status(400).send({success:false, message:"Booking id is required*"})
 }

 let updatedata = {
    update_at:new Date()
 }

 if(booking_status){
    updatedata.booking_status = booking_status
 }

 if(time_slot){
    updatedata.time_slot = time_slot
 }

 let updateBooking = await collection.updateOne(
    {_id: ObjectId.createFromHexString(booking_id)},
    {$set: updatedata}
 )

 if(updateBooking.matchedCount === 0){
    return res.status(400).send({success:false, message:"Booking not found"}    )
 }

 return res.status(200).send({success:true, message:"Booking updated successful!!!"})
}

module.exports = {UpdateBooking}