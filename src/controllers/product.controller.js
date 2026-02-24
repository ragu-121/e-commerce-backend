const db = require("../config/db");

exports.getProducts = async (req, res) => {
  const { search, category, sort } = req.query;
  let query = "SELECT * FROM products WHERE 1=1";

  if (search) query += ` AND name LIKE '%${search}%'`;
  if (category) query += ` AND category='${category}'`;
  if (sort === "price_asc") query += " ORDER BY price ASC";
  if (sort === "price_desc") query += " ORDER BY price DESC";

  const [products] = await db.query(query);
  res.json(products);
};

exports.createProduct = async (req, res) => {
  const { name, price, category, description } = req.body;
  if (!req.file) {
    return res.status(400).json({ message: "Image is required" });
  }
   const imageUrl = `/uploads/${req.file.filename}`;

  await db.query(
    "INSERT INTO products (name, price, category, description, image_url) VALUES (?, ?, ?, ?, ?)",
    [name, price, category, description, imageUrl]
  );
  // console.log(name, price, category,imageUrl);

  res.status(201).json({ message: "Product created",imageurl: imageUrl });
};
