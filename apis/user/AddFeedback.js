const { ObjectId } = require("mongodb");
const connectDB = require("../../db/connections");

let AddFeedback = async (req, res) => {
  try {
    let db = await connectDB();
    let collection = db.collection("feedback");
    let { service_id, feedback_message, rating } = req.body;
    if (!service_id || !feedback_message || !rating) {
      return res.status(400).send({
        success: false,
        message: "Please provide all the required fields!",
      });
    }

   let insertFeedback = await collection.insertOne({
    user_id: req.user_id,
    service_id: ObjectId.createFromHexString(service_id),
    feedback_message,
    rating,
    feedback_date: new Date(),
   })

    if (insertFeedback.acknowledged) {
      return res
        .status(201)
        .send({ success: true, message: "Feedback added successfully!" });
    }
  } catch (e) {
    return res
      .status(500)
      .send({ success: false, message: "Internal Server Error" });
  }
};

module.exports = { AddFeedback };
