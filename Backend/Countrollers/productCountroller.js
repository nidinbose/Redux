import Product from '../Modeles/product.model.js'


export async function createProduct(req, res) {
  try {
    const { image, title, description, price } = req.body;

    if (!image || !title || !price)
      return res.status(400).json({ message: "Fields are empty" });

    const product = await Product.create({
      image,
      title,
      description,
      price
    });

    if (!product)
      return res.status(400).json({ message: "Product creation failed" });

    return res.status(201).json({
      message: "Product created successfully",
      product
    });

  } catch (error) {
    return res.status(500).json({
      message: "Internal error in product creation"
    });
  }
}


export async function getProducts(req, res) {
  try {
    const products = await Product.find();

    if (!products)
      return res.status(404).json({ message: "No products found" });

    return res.status(200).json(products);

  } catch (error) {
    return res.status(500).json({
      message: "Internal error fetching products"
    });
  }
}


export async function getProductById(req, res) {
  try {
    const { id } = req.params;

    if (!id)
      return res.status(400).json({ message: "Product ID required" });

    const product = await Product.findById(id);

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    return res.status(200).json(product);

  } catch (error) {
    return res.status(500).json({
      message: "Internal error fetching product"
    });
  }
}


export async function updateProduct(req, res) {
  try {
    const { id } = req.params;

    if (!id)
      return res.status(400).json({ message: "Product ID required" });

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    if (!updatedProduct)
      return res.status(404).json({ message: "Product not found" });

    return res.status(200).json({
      message: "Product updated successfully",
      updatedProduct
    });

  } catch (error) {
    return res.status(500).json({
      message: "Internal error updating product"
    });
  }
}


export async function deleteProduct(req, res) {
  try {
    const { id } = req.params;

    if (!id)
      return res.status(400).json({ message: "Product ID required" });

    const product = await Product.findByIdAndDelete(id);

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    return res.status(200).json({
      message: "Product deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({
      message: "Internal error deleting product"
    });
  }
}
