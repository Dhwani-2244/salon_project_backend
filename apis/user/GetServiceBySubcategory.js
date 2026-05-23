const { ObjectId } = require("mongodb");
const connectDB = require("../../db/connections")

let GetServiceBySubCategory = async (req, res)=>{
    let db = await connectDB();
    let collection = db.collection("services");
    let {subcategory_id} = req.params;
    let services = await collection.find({subcategory_id:ObjectId.createFromHexString(subcategory_id)}).toArray();

    if (!services) {
        return res.status(400).send({success:false, message:"No any service find"})
    }
    return res.status(200).send({success:true, message:"Sub Category fetched succesfully ",services})
}

module.exports = {GetServiceBySubCategory}