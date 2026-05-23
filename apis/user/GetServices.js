const { ObjectId } = require("mongodb");
const connectDB = require("../../db/connections");
const express = require("express");

let GetServices = async (req, res) => {
  try {
    let { category_id, subcategory_id, min_price, max_price } = req.query;

    console.log(category_id);
    console.log(subcategory_id);
    console.log(min_price);
    console.log(max_price);

    let filter = { status: "Active" };

    if (category_id) {
      filter.category_id = ObjectId.createFromHexString(category_id);
    }

    if (subcategory_id) {
      filter.subcategory_id = ObjectId.createFromHexString(subcategory_id);
    }
    if (min_price || max_price) {
      filter.price = {};
      if (min_price) {
        filter.price.$gte = parseFloat(min_price);
      } else if (max_price) {
        filter.price.$lte = parseFloat(max_price);
      } else if (min_price && max_price) {
        filter.price.$gte = parseFloat(min_price);
        filter.price.$lte = parseFloat(max_price);
      }
    }

    let db = await connectDB();
    let collection = db.collection("services");
    let services = await collection.find(filter).toArray();

    return res.status(200).send({
      success: true,
      message: "SERVICES FETCHED SUCCESSFULLY",
      services,
    });
  } catch (err) {
    return res
      .status(500)
      .send({ success: false, message: "Internal Server Error" });
  }
};
module.exports = { GetServices };
