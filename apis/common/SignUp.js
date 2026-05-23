const connectDB = require("../../db/connections");

let Signup = async (req, res) => {
  try {
    let db = await connectDB();
    let collection = db.collection("users");
    let { full_name, email, password, mobile_no, city } = req.body;

    console.log(email);
    console.log(mobile_no);

    if (!full_name || !email || !password | !mobile_no || !city) {
      return res
        .status(400)
        .send({ success: false, message: "All fields are required" });
    }

    let userExists = await collection.findOne({
      $or: [{ email }, { mobile_no }],
    });
    console.log(userExists);

    if (userExists) {
      return res
        .status(400)
        .send({ success: false, message: "User already exists!" });
    }

    let user = {
      full_name,
      email,
      password,
      mobile_no,
      city,
      profile_image: "",
      status: "Active",
      created_at: new Date(),
    };

    let insertedUser = await collection.insertOne(user);

    if (insertedUser.acknowledged) {
      return res
        .status(201)
        .send({ status: true, message: "User created successfully!" });
    }
  } catch (error) {
    return res.status(500).send({ success: false, message: "Server Error" });
  }
};

module.exports = { Signup };
