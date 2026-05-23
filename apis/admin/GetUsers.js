const connectDB = require("../../db/connections");

let GetUsers = async (req, res) => {
  let db = await connectDB();
  let collection = db.collection("users");
  let users = await collection.find({},{projection:{password:0}})
    .toArray();
    return res.status(200).send({success:true, message:"USER FETCHED SUCCESSFUL.", users})
};

module.exports = {GetUsers}

