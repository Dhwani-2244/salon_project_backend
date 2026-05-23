const connectDB = require("../../db/connections");

let AddAdminServices = async (req, res) => {
  let db = await connectDB();
  let collection = db.collection("services");
  let {
    category_id,
    subcategory_id,
    service_name,
    service_description,
    price,
    duration_mins,
  } = req.body;
  let service_image = req.file ? `/uploads/services/${req.file.filename}` : "";

  let insertServices = await collection.insertOne({
    category_id,
    subcategory_id,
    service_name,
    service_description,
    price,
    duration_mins,
    service_image,
  });

  if (insertServices.acknowledged) {
    return res
      .status(201)
      .send({ success: true, message: "Serviec Added successful." });
  }
};

module.exports = { AddAdminServices };
