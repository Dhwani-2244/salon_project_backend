const connectDB = require("../../db/connections");

let GetFeedback = async (req, res) => {
  let db = await connectDB();
  let collection = db.collection("feedbacks");
  let feedbacks = await collection.find({}).toArray();
  return res
    .status(200)
    .send({ success: true, message: "Feedback Fetched Successful", feedbacks });
};
module.exports = {GetFeedback}