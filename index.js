let express = require("express");
const { GetCategories } = require("./apis/user/GetCategory");
const connectDB = require("./db/connections");
const { GetSubCategory } = require("./apis/user/GetSubCategory");
const { GetServices } = require("./apis/user/GetServices");
const { GetServiceDetails } = require("./apis/user/GetServiceDetails");
let app = express();
let cors = require("cors");
const { Signup } = require("./apis/common/SignUp");
const { sign } = require("jsonwebtoken");
const { Login } = require("./apis/common/Login");
const { GetProfile } = require("./apis/user/GetProfile");
const AuthMiddleware = require("./auth/auth");
const { DeleteAdminCategory } = require("./apis/admin/DeleteAdminCategory");
const { GetAdminCategories } = require("./apis/admin/GetAdminCategoris");
const { GetAdminServices } = require("./apis/admin/GetAdminServices");
const { DeleteAdminService } = require("./apis/admin/DeleteAdminServices");
const { GetAdminSubCategories } = require("./apis/admin/GetAdminSubCategory");
const {
  DeleteAdminSubCategory,
} = require("./apis/admin/DeleteAdminSubCategory");
const { AddAdminCategory } = require("./apis/admin/AddAdminCategory");
const { AddGenralInquiry } = require("./apis/user/AddGenralInquiry");
const {
  categoryUpload,
  subCategoryUpload,
  profileUpload,
  servicesUpload,
} = require("./Multer/multer");
const { AddAdminSubCategory } = require("./apis/admin/AddAdminSubCategory");
const { AddFeedback } = require("./apis/user/AddFeedback");
const { UpdateAdminCategory } = require("./apis/admin/UpdateAdminCategory");
const {
  UpdateAdminSubCategory,
} = require("./apis/admin/UpdateAdminSubCategory");
const {
  SubCategoryByCategory,
} = require("./apis/user/SubCategoryByCategories");
const { UpdateProfile } = require("./apis/user/UpdateProfile");
const { MyGenralInquiries } = require("./apis/user/MyGeneralInquiries");
const { GetUsers } = require("./apis/admin/GetUsers");
const { AddAdminServices } = require("./apis/admin/AddAdminServices");
const { bookingService } = require("./apis/user/BookService");
const { GenOrder } = require("./apis/user/GenOrder");
const { GetBooking } = require("./apis/admin/GetAllBookings");
const { UpdateBooking } = require("./apis/admin/UpdateBooking");
const { GetPayments } = require("./apis/admin/GetPayments");
const { UpdateService } = require("./apis/admin/UpdateAdminServices");
const { VerifyPayment } = require("./apis/user/VerifyPayment");
const { GetFeedback } = require("./apis/admin/GetFeedbacks");
const { GetInquiries } = require("./apis/admin/GetInquiries");
const { MyBooking } = require("./apis/user/GetMyBooking");
const { ServiceByCategory } = require("./apis/user/ServiceByCategory");
const {
  GetServiceBySubCategory,
} = require("./apis/user/GetServiceBySubcategory");
const { GetServiceCategory } = require("./apis/user/GetServiceByCategory");
app.use(cors());
app.use(express.json());

require("dotenv").config();
let port = process.env.PORT || 8000;
app.use("/uploads/categories", express.static("uploads/categories"));
app.use("/uploads/subcategories", express.static("uploads/subcategories"));
app.get("/", (req, res) => {
  return res.status(200).send({ success: true, message: "SERVER IS RUNNING" });
});

// ==========================================USER ROUTES==========================================
// GET CATEGORIES
app.get("/categories", GetCategories);

//  GET SUBCATEGORIES
app.get("/service_subcategories", GetSubCategory);

// GET SUBCATEGORY BY CATEGORY
app.get("/subcategoriesbycategories/:category_id", SubCategoryByCategory);

// GET SERVICE BY SUBCATEGORY
app.get("/servicesbysubcategories/:subcategory_id", GetServiceBySubCategory);

// GET SERVICES
app.get("/services", GetServices);

// GET SERVICE DETAILS
app.get("/services/:id", GetServiceDetails);

// GET SERVICE BY CATEGORY
app.get("/servicebycategory/:category_id", GetServiceCategory);

// GET INQUIRIES
app.get("/myinqiuiries", AuthMiddleware, MyGenralInquiries);

// MY BOOKING
app.get("/mybooking", AuthMiddleware, MyBooking);

// SERVICE BY CATEGORY
app.get("/servicebycategory", AuthMiddleware, ServiceByCategory);
// POST SIGNUP
app.post("/signup", Signup);

// POST SIGNIN
app.post("/login", Login);
connectDB();

// USER PROTECTED GET PROFILE
app.get("/api/profile", AuthMiddleware, GetProfile);
app.get("/api/verifypayment", AuthMiddleware, VerifyPayment);
app.put(
  "/api/profileupdate",
  AuthMiddleware,
  profileUpload.single("profile_image"),
  UpdateProfile,
);

app.post("/api/feedback", AuthMiddleware, AddFeedback);
app.post("/api/bookservice", AuthMiddleware, bookingService);
app.post("/api/genorder", AuthMiddleware, GenOrder);

// ===========================================ADMIN PROTECTED ROUTES==========================================
// DELETE CATEGORY
app.get("/api/admin/categories", AuthMiddleware, GetAdminCategories);
app.get("/api/admin/services", AuthMiddleware, GetAdminServices);
app.get("/api/admin/bookings", AuthMiddleware, GetBooking);
app.get("/api/admin/inquiries", AuthMiddleware, GetInquiries);
app.get("/api/admin/feedback", AuthMiddleware, GetFeedback);
app.get("/api/admin/payments", AuthMiddleware, GetPayments);
app.get(
  "/api/admin/service_subcategories",
  AuthMiddleware,
  GetAdminSubCategories,
);
app.get(
  "/api/admin/deletecategories/:category_id",
  AuthMiddleware,
  DeleteAdminCategory,
);

app.get("/api/admin/users", AuthMiddleware, GetUsers);
app.get(
  "/api/admin/deleteservices/:service_id",
  AuthMiddleware,
  DeleteAdminService,
);

app.post(
  "/api/admin/addcategory",
  AuthMiddleware,
  categoryUpload.single("category_image"),
  AddAdminCategory,
);

app.put(
  "/api/admin/updatecategory",
  AuthMiddleware,
  categoryUpload.single("category_image"),
  UpdateAdminCategory,
);
app.put(
  "h",
  AuthMiddleware,
  servicesUpload.single("service_image "),
  UpdateService,
);
app.put("/api/admin/updatebooking", AuthMiddleware, UpdateBooking);

app.post(
  "/api/admin/addsubcategory",
  AuthMiddleware,
  subCategoryUpload.single("subcategory_image"),
  AddAdminSubCategory,
);

app.post(
  "/api/admin/addservices",
  AuthMiddleware,
  servicesUpload.single("service_image"),
  AddAdminServices,
);

app.put(
  "/api/admin/updatesubcategory",
  AuthMiddleware,
  subCategoryUpload.single("subcategory_image"),
  UpdateAdminSubCategory,
);

app.post("/api/addgeneralinquiry", AuthMiddleware, AddGenralInquiry);

app.get(
  "/api/admin/deletesubcategories/:category_id",
  AuthMiddleware,
  DeleteAdminSubCategory,
);
app.listen(port, () => {
  console.log("SERVER IS RUNNING ON PORT");

});
