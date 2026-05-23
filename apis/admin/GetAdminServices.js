const { ObjectId } = require("mongodb");
const connectDB = require("../../db/connections");

let GetAdminServices = async (req,res)=>{
   try{
      let{category_id,subcategory_id,min_price,max_price}=req.query;
      let filter={status:"Active"};

      if(category_id){
        filter.category_id=ObjectId.createFromHexString(category_id);
      }

      if(subcategory_id){
        filter.subcategory_id=ObjectId.createFromHexString(subcategory_id);
      }
      if(min_price || max_price){
         filter.price={};
         if(min_price){
            filter.price.$gte=parseFloat(min_price);
         }
         if(max_price){
            filter.price.$lte=parseFloat(max_price);
         }
         if(min_price&& max_price){
            filter.price.$gt=parseFloat(min_price);
            filter.price.$lt=parseFloat(max_price);
         }
      }

 let db = await connectDB();
    let collection = db.collection("services");
    let services_data = await collection.find(filter).toArray();
    if(!services_data){
        return res.status(400).send({success:false, message:"Services Not Found"});
    }else{
        return res.status(200).send({success:true, services:services_data});
    }
   }catch(e){
      return res.status(500).send({success:false,message:"Internal Server Error"});
   }
    
}
module.exports = { GetAdminServices };