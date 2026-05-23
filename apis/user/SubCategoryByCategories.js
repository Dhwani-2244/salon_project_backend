const { ObjectId } = require("mongodb");
const connectDB = require("../../db/connections");

let SubCategoryByCategory = async (req, res) => {
    try {
  let db = await connectDB();
  let collection = db.collection("service_subcategories");
  let { category_id } = req.params;
  let subcategory = await collection
    .find({
      category_id: ObjectId.createFromHexString(category_id),
    })
    .toArray();

  if (!subcategory) {
    return res
      .status(400)
      .send({ success: false, message: "No Sub category Find" });
  } else {
    return res.status(200).send({ success: true, message: subcategory });
  }
    } catch (e) {
      return res
        .status(500)
        .send({ success: false, message: "Internal Server error " });
    }
};

module.exports = { SubCategoryByCategory };
