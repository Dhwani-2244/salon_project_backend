const { ObjectId } = require("mongodb");
const connectDB = require("../../db/connections")

let bookingService = async(req, res)=>{
    let db = await connectDB();
    let servicecollection = db.collection("services");
    let {service_id, booking_date, notes} = req.body;

    if(!service_id || !booking_date){
        return res.status(400).send({success:false, message:"Service id and booking date is required."})
    }
    let service = await servicecollection.findOne({_id: ObjectId.createFromHexString(service_id), status:"Active"})
    if(!service){
        return res.status(400).send({success:false, message:"Service not found"})
    }   
    let bookingcollection = db.collection("bookings");

    let bookservice = await bookingcollection.insertOne({
        user_id: ObjectId.createFromHexString(req.user.id),
        service_id: ObjectId.createFromHexString(service_id),
        booking_date,
        time_slot:"",
        total_amount: service.price,
        booking_status:"pending",
        payment_status:"pending",
        updated_at:new Date(),
        created_at: new Date(),
    })

    if(bookservice.acknowledged){
        return res.status(201).send({success:true, message:"service booked successfully.", booking_id: bookservice.insertedId})
    }
}

module.exports = {bookingService}