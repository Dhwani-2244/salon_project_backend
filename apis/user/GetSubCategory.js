// service_subcategories

const connectDB = require("../../db/connections");

let GetSubCategory = async (req, res) => {
  try {
    let db = await connectDB();
    let collection = db.collection("service_subcategories");
    let subcategories = await collection.find({ status: "Active" }).toArray();

    return res
      .status(200)
      .send({
        success: true,
        message: "SUBCATEGORIES FETCHED SUCCESSFULLY",
        subcategories,
      });
  } catch (err) {
    return res
      .status(500)
      .send({ success: false, message: "Internal Server Error" });
  }
};
module.exports = { GetSubCategory };
