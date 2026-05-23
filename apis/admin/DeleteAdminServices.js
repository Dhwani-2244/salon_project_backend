const { ObjectId } = require("mongodb");
const connectDB = require("../../db/connections");

let DeleteAdminService = async (req, res) => {
  try {
    let db = await connectDB();
    let collection = db.collection("services");
    let { service_id } = req.params;
    let removeService = await collection.deleteOne({
      _id: ObjectId.createFromHexString(service_id),
    });
    if (removeService.deletedCount > 0) {
      return res
        .status(200)
        .send({ success: true, message: "Service deleted successfully!" });
    }
  } catch (e) {
    return res
      .status(500)
      .send({ success: false, message: "Internal Server Error" });
  }
};

module.exports = { DeleteAdminService };
