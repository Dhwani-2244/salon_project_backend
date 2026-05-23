const connectDB = require("../../db/connections");

let GetAdminCategories = async (req, res) => {
  try {
    let db = await connectDB();
    let collection = db.collection("service_categories");
    let categories = await collection.find({ status: "Active" }).toArray();
 
    return res
      .status(200)
      .send({
        success: true,
        message: "CATEGORIES FETCHED SUCCESSFULLY",
        categories,
      });
  } catch (err) {
    return res
      .status(500)
      .send({ success: false, message: "Internal Server Error" });
  }
};
module.exports = { GetAdminCategories };
