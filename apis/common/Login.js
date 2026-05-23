const connectDB = require("../../db/connections");
const jwt = require("jsonwebtoken");
require("dotenv").config();
let jwt_secret = process.env.JWT_SECRET;

let Login = async (req, res) => {
  try {
    let db = await connectDB();
    let collection = db.collection("users");
    let { email, password } = req.body;
    let user = await collection.findOne({ email, password });
    let userData = {
      id: user._id,
      full_name: user.full_name,
      email: user.email,
      mobile_no: user.mobile_no,
      role: user.role,
      status: user.status,
    };
    let token = jwt.sign(userData, jwt_secret, { expiresIn: "3h" });
    if (user) {
      return res
        .status(200)
        .send({ success: true, message: "Sign In Successful", token });
    } else {
      return res
        .status(400)
        .send({ success: false, message: "Invalid email or password!" });
    }
  } catch (error) {
    return res.status(500).send({ success: false, message: "Server Error" });
  }
};

module.exports = { Login };
