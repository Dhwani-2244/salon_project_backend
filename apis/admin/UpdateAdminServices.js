const { ObjectId } = require("mongodb");
const connectDB = require("../../db/connections")

let UpdateService = async (req, res)=>{
    let db = await connectDB();
    let collection = db.collection("services");
    let {service_id, category_id, subcategory_id, service_name, service_description, price, duration_mins, status} = req.body;
    
    if (!service_id) {
        return res.status(400).send({success:false, message:"Service ID is required"});
    }

    let updatedata ={
        update_at:new Date()
    }

    if(service_name){
        updatedata.service_name= service_name
    }
    if(service_description){
        updatedata.service_description = service_description
    }
    if(price){
        updatedata.price = price
    }
    if(duration_mins){
        updatedata.duration_mins = duration_mins
    }
    if(status){
        updatedata.status= status
    }
    if(req.file){
        updatedata.service_image = `/uploads/services/${req.file.filename}`
    }

    let updateService = await collection.updateOne(
        {_id:ObjectId.createFromHexString(service_id)},
        {$set:updatedata}
    )

    if (updateService.matchedCount === 0 ) {
        return res.status(400).send({success:false, message:"service not found"})
    }

    return res.status(200).send({success:true, message:"category update success"})
}

module.exports = {UpdateService}