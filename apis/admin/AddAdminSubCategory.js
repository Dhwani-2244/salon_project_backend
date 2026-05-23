const connectDB = require("../../db/connections");

let AddAdminSubCategory = async (req, res) => {
  try {
    let db = await connectDB();
    let collection = db.collection("service_subcategories");
    let { subcategory_name, subcategory_description, category_id } = req.body;
    let subcategory_image = req.file
      ? `/uploads/subcategories/${req.file.filename}`
      : "";

    if (!subcategory_name || !subcategory_description || !subcategory_image) {
      return res.status(400).send({
        success: false,
        message: "reuire all fields",
      });
    }
    let insertSubCategory = await collection.insertOne({
      category_id,
      subcategory_name,
      subcategory_description,
      subcategory_image,
    });

    if (insertSubCategory.acknowledged) {
      return res
        .status(201)
        .send({ success: true, message: "SubCategory added successfully!" });
    }
  } catch (e) {
    return res
      .status(500)
      .send({ success: false, message: "Internal Server Error" });
  }
};

module.exports = { AddAdminSubCategory };
