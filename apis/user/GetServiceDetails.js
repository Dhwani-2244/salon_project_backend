const { ObjectId } = require("mongodb");
const connectDB = require("../../db/connections");

let GetServiceDetails = async (req, res) => {
  try {
    let { id } = req.params;
    let db = await connectDB();
    let collection = db.collection("services");
    let servicedetails = await collection.findOne({
      _id: ObjectId.createFromHexString(id),
      status: "Active",
    });

    if (!servicedetails) {
      return res
        .status(404)
        .send({ success: false, message: "Service not found" });
    }
    return res
      .status(200)
      .send({ success: true, message: "Service found", servicedetails });
  } catch (err) {
    return res
      .status(500)
      .send({ success: false, message: "Internal Server Error" });
  }
};

module.exports = { GetServiceDetails };
