const express = require("express");
const { protect, admin } = require("../middleware/authMiddleware");
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getRelatedProducts,
} = require("../controllers/productController");

const router = express.Router();
router.route("/")
  .get(getProducts)
  .post(createProduct);

  
// router.route("/").get(getProducts).post(protect, admin, createProduct);
router
  .route("/:id")
  .get(getProductById)
  .put(protect, admin, updateProduct)
  .delete(protect, admin, deleteProduct);

  router.get("/related/:id", getRelatedProducts);

module.exports = router;
