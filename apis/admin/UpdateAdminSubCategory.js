const { ObjectId } = require("mongodb");
const connectDB = require("../../db/connections");

let UpdateAdminSubCategory = async (req, res) => {
  //   try {
  let db = await connectDB();
  let collection = db.collection("service_subcategories");
  let { subcategory_id, subcategory_name, subcategory_description, status } = req.body;

  if (!subcategory_id) {
    return res
      .status(400)
      .send({ success: false, message: "Sub Category ID is required" });
  }

  let update_fields = {
    update_at: new Date()
  };

  if (subcategory_name) {
    update_fields.subcategory_name = subcategory_name;
  }
  if (subcategory_description) {
    update_fields.subcategory_description = subcategory_description;
  }
  if (status) {
    update_fields.status = status;
  }
  if (req.file) {
    update_fields.category_image = `/uploads/subcategories/${req.file.filename}`;
  }
  let updateSubCategory = await collection.updateOne({_id:ObjectId.createFromHexString(subcategory_id)},{$set:update_fields})
  if (updateSubCategory.matchedCount === 0) {
    return res
      .status(400)
      .send({ success: false, message: "Sub Category not found" });
  }
  return res
    .status(200)
    .send({ success: true, message: "Sub Category updated successfully!" });
  //   } catch (e) {
  //     return res
  //       .status(500)
  //       .send({ success: false, message: "Internal Server Error" });
  //   }
};
module.exports = { UpdateAdminSubCategory };
