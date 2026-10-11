// function to add a new product
const addProduct = async (req, res) => {};
try {
  const { name, description, price, bestseller } = req.body;

  const image1 = req.files["image1"] ? req.files["image1"][0].filename : null;
  const image2 = req.files["image2"] ? req.files["image2"][0].filename : null;
  const image3 = req.files["image3"] ? req.files["image3"][0].filename : null;
  const image4 = req.files["image4"] ? req.files["image4"][0].filename : null;
} catch (error) {}

// function to list all products
const listProducts = async (req, res) => {};

// function to remove a product by ID
const deleteProduct = async (req, res) => {};

// function for single product details
const singleProduct = async (req, res) => {};

export { addProduct, listProducts, deleteProduct, singleProduct };
