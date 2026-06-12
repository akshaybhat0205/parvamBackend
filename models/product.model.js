const mongoose = require("mongoose");
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: false,
    },
    rating: {
      type: Number,
      required: false,
    },
  },
  { timestamps: true },
);
const Product = mongoose.model("Product", productSchema);
module.exports = Product;
