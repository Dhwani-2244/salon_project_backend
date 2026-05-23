const { ObjectId } = require("mongodb");
const connectDB = require("../../db/connections")

let GetServiceCategory = async (req, res)=>{
    let db = await connectDB();
    let collection = db.collection("services");
    let {category_id} = req.params;
    let services = await collection.find({category_id:ObjectId.createFromHexString(category_id)}).toArray();

   if (!services) {
        return res.status(400).send({success:false, message:"No any service find"})
    }
    return res.status(200).send({success:true, message:"Category fetched succesfully ",services})
}

module.exports = { GetServiceCategory };