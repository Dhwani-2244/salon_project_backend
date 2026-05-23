let multer = require("multer");
let path = require("path");

// initializing multer storage

const categoryStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/categories");
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const subCategoryStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/subcategories");
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const profileStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/profile");
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const serviceStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/services");
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

// MIDDLEWARES

const categoryUpload = multer({
  storage: categoryStorage,
});

const subCategoryUpload = multer({
  storage: subCategoryStorage,
});

const profileUpload = multer({
  storage: profileStorage,
});

const servicesUpload= multer({
  storage: serviceStorage,
});

module.exports = { categoryUpload, subCategoryUpload, profileUpload, servicesUpload };
