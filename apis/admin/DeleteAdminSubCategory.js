const { ObjectId } = require("mongodb");
const connectDB = require("../../db/connections");

let DeleteAdminSubCategory = async (req, res) => {
  try {
    let db = await connectDB();
    let collection = db.collection("service_subcategories");
    let { subcategory_id } = req.params;
    let removeSubCategory = await collection.deleteOne({
      _id: ObjectId.createFromHexString(subcategory_id),
    });
    if (removeSubCategory.deletedCount > 0) {
      return res
        .status(200)
        .send({ success: true, message: "SubCategory deleted successfully!" });
    }
  } catch (e) {
    return res
      .status(500)
      .send({ success: false, message: "Internal Server Error" });
  }
};

module.exports = { DeleteAdminSubCategory };
