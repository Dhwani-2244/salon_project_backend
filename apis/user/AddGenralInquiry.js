const connectDB = require("../../db/connections");

let AddGenralInquiry = async (req, res) => {
  try {
    let db = await connectDB();
    let collection = db.collection("general_inquiries");
    let { inquiry_subject, inquiry_message } = req.body;

    if (!inquiry_subject || !inquiry_message) {
      return res.status(400).send({
        success: false,
        message: "Please provide all the required fields!",
      });
    }

    let insertInquiry = await collection.insertOne({
      user_id: req.user_id,
      inquiry_subject,
      inquiry_message,
    });

    if (insertInquiry.acknowledged) {
      return res
        .status(201)
        .send({ success: true, message: "Inquiry added successfully!" });
    }
  } catch (e) {
    return res
      .status(500)
      .send({ success: false, message: "Internal Server Error" });
  }
};

module.exports = { AddGenralInquiry };