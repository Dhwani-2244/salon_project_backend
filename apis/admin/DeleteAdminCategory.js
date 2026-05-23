const { ObjectId } = require("mongodb");
const connectDB = require("../../db/connections");

let DeleteAdminCategory = async (req, res) => {
  try {
    let db = await connectDB();
    let collection = db.collection("service_categories");
    let { category_id } = req.params;
    let removeCategory = await collection.deleteOne({
      _id: ObjectId.createFromHexString(category_id),
    });
    if (removeCategory.deletedCount > 0) {
      return res
        .status(200)
        .send({ success: true, message: "Category deleted successfully!" });
    }
  } catch (e) {
    return res
      .status(500)
      .send({ success: false, message: "Internal Server Error" });
  }
};

module.exports = { DeleteAdminCategory };
