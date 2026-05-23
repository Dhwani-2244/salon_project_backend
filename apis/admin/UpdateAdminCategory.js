const { ObjectId } = require("mongodb");
const connectDB = require("../../db/connections");

let UpdateAdminCategory = async (req, res) => {
  try {
    let db =await connectDB();
    let collection = db.collection("service_categories");
    let { category_id, category_name, category_description, status } = req.body;

    if (!category_id) {
      return res
        .status(400)
        .send({ success: false, message: "Category ID is required" });
    }

    let update_fileds = {
      update_at: new Date(),
    };

    if (category_name) {
      update_fileds.category_name = category_name;
    }
    if (category_description) {
      update_fileds.category_description = category_description;
    }
    if (status) {
      update_fileds.status = status;
    }

    if(req.file){
        update_fileds.category_image = `/uploads/categories/${req.file.filename}`;
    }

    let updateCategory = await collection.updateOne(
      { _id: ObjectId.createFromHexString(category_id) },
      { $set: update_fileds },
    );

    if (updateCategory.matchedCount === 0) {
      return res
        .status(400)
        .send({ success: false, message: "Category not found" });
    }

    return res
      .status(200)
      .send({ success: true, message: "Category updated successfully!" });
  } catch (e) {
    return res
      .status(500)
      .send({ success: false, message: "Internal Server Error" });
  }
};

module.exports = { UpdateAdminCategory };