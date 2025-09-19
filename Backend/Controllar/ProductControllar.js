const Product = require ('../Model/ProductModel');

//  Insert data in Product table
const create = async (req, res ) => {
    try{
        const result = await Product.create(req.body);
        res.status(201).json(result);
       console.log("Product table create sucessfully");
    } catch (err) {
        res.status(500).json({err});
    }
};

// Access Product data
const findall = async (req, res) => {
    try{
        const result = await Product.findAll();
        res.status(200).json(result);
    } catch (err) {
        res.status(500).json(err);
    }
};

// Update Product
const update = async (req, res) => {
  try {
    const { id } = req.params;   // 👈 URL se id milegi
    const [updated] = await Product.update(req.body, {
      where: { id: id }
    });

    if (updated) {
      const updatedProduct = await Product.findByPk(id);
      res.status(200).json(updatedProduct);
    } else {
      res.status(404).json({ message: "Product not found" });
    }
  } catch (err) {
    console.error("Error while updating product:", err);
    res.status(500).json({ error: "Failed to update product" });
  }
};

// ✅ Remove single product
const remove = async (req, res) => {
  try {
    const { product_id } = req.params;
    await Product.destroy({ where: { product_id } });

    const cart = await Product.findAll();

    res.json(cart);
  } catch (err) {
    console.error("Remove cart error:", err);
    res.status(500).json({ error: 'Failed to remove item' });
  }
};

module.exports = {create, findall, update, remove};