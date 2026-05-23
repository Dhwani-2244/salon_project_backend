const { ObjectId } = require("mongodb");
const connectDB = require("../../db/connections");

let VerifyPayment = async (req, res) => {
  try {
    let {
      booking_id,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;
    if (
      !booking_id ||
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return res
        .status(400)
        .send({ success: false, message: "All fields are required" });
    }

    const genrateSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id} | {${razorpay_payment_id}`)
      .digest("hex");
    if (genrateSignature != razorpay_signature) {
      return res
        .status(400)
        .send({ success: false, message: "PAYMENT FAILED" });
    }

    let db = await connectDB();
    let booking_collection = db.collection("bookings");
    let booking = await booking_collection.findOne({
      _id: ObjectId.createFromHexString(booking_id),
      user_id: ObjectId.createFromHexString(req.user.id),
    });

    if (!booking) {
      return res
        .status(400)
        .send({ success: false, message: "BOOKING NOT FOUND" });
    }

    if (booking.paymeny_status == "paid") {
      return res
        .status(200)
        .send({ success: true, message: "BOOKING ALREADY PAID" });
    }

    let paymentcollection = db.collection("payments");

    let insertPayment = await payment_collection.insertOne({
      user_id: ObjectId.createFromHexString(req.user.id),
      booking_id: ObjectId.createFromHexString(booking_id),
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      amount: booking.total_amount,
      payment_status: "paid",
      payment_date: new Date(),
    });

    if (insertPayment.acknowledged) {
      let updateStatus = await booking_collection.updateOne(
        {
          _id: ObjectId.createFromHexString(booking_id),
          user_id: ObjectId.createFromHexString(req.user.id),
        },
        { $set: { booking_status: "booked", payment_status: "paid" } },
      );
      return res
        .status(200)
        .send({ success: true, message: "PAYMENT SUCCESSFUL." });
    }
  } catch (e) {
    return res
      .status(500)
      .send({ success: false, message: "INTERNAL SERVER ERROR" });
  }
};

module.exports = { VerifyPayment };
