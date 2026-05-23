const { ObjectId } = require("mongodb");
const connectDB = require("../../db/connections");

let GetProfile = async (req, res) => {
  try {
    let db = await connectDB();
    let collection = db.collection("users");
    let profile = await collection.findOne(
      { _id: ObjectId.createFromHexString(req.user.id) },
      { projection: { password: 0 } },
    );

    if (!profile) {
      return res
        .status(400)
        .send({ success: false, message: "user not found!" });
    }

    return res.status(200).send({
      success: true,
      message: "Profile fetched successfully!",
      profile,
    });
  } catch (e) {
    return res
      .status(500)
      .send({ success: false, message: "Internal Server Error" });
  }
};

module.exports = { GetProfile };
