const express = require("express");
const app = express();
const dotenv = require("dotenv");
const connection = require('/config/db');
const PORT = 3000;

dotenv.config();
connection();

app.use(express.json());
const productRoutes = require('/routes/productRoutes');
app.use('/ecom',productRoutes);

app.listen(PORT , (req,res) => {
    console.log(`Server is running on ${PORT}`);
});