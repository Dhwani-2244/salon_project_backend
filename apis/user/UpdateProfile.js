const { ObjectId } = require("mongodb");
const connectDB = require("../../db/connections")

let UpdateProfile = async(req, res)=>{
   try {
     let db = await connectDB();
    let collection = db.collection("users");
    let {user_id, full_name, mobile_no, city} = req.body;
    
    if (!user_id) {
        return res.status(400).send({success: false, message:"User Id require"})
    }

    let updatefield = {
        update_at: new Date()
    } 

    if (full_name) {
        updatefield.full_name = full_name
    }
    if (mobile_no) {
        updatefield.mobile_no = mobile_no
    }
    if(city){
        updatefield.city = city
    }

    if(req.file){
        updatefield.profile_image = `uploads/profile/${req.file.filename}`
    }

    let updateprofile = await collection.updateOne({
       _id:ObjectId.createFromHexString(user_id)
       
    }, {
        $set:updatefield
    })

     if (updateprofile.matchedCount === 0) {
      return res
        .status(400)
        .send({ success: false, message: "Profile not Updated" });
    }

    return res.status(200).send({success:true, message:"Profile updated successful!!!"})

   } catch (e) {
    return res.status(500).send({success:false, message:"Internal server error"})
   }
}

module.exports = {UpdateProfile}