const connectDB = require("../../db/connections");

let AddAdminCategory = async (req, res) => {
  try {
    let db = await connectDB();
    let collection = db.collection("service_categories");
    let { category_name, category_description } = req.body;

    let category_image = req.file ? `/uploads/categories/${req.file.filename}` : "";
    let insertCategory = await collection.insertOne({
      category_name,
      category_description,
      category_image,
    });

    if (insertCategory.acknowledged) {
      return res
        .status(201)
        .send({ success: true, message: "Category added successfully!" });
    }
  } catch (e) {
    return res
      .status(500)
      .send({ success: false, message: "Internal Server Error" });
  }
};

module.exports = { AddAdminCategory };
