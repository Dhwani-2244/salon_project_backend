const { ObjectId } = require("mongodb");
const connectDB = require("../../db/connections");
const express = require("express")

let MyGenralInquiries = async (req, res) => {
  try {
    let db = await connectDB();
    let collection = db.collection("general_inquiries");
    let gentalinquiries = await collection.findOne(
        {user_id:ObjectId.createFromHexString(req.user.id)}
    )

    if (!gentalinquiries) {
      return res.status(400).send({ success: false, message: "No inquiry found" });
    }

    return res
      .status(200)
      .send({ success: true, message: "Inquiry finded successfully",data:gentalinquiries });
  }catch (e) {
    console.log(error);
    return res.status(500).send({ success: false, message: "Internal Server error" });
  }
};
module.exports = {MyGenralInquiries}
