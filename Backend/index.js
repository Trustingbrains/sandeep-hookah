const cors = require('cors');
const express = require('express');
const UserRoutes = require('./Routes/UserRoutes');
const ProductRoutes = require ('./Routes/ProductRoutes');
const OrderRoutes = require ('./Routes/OrderRoutes');
const CartRoutes = require ('./Routes/CartRoutes');

const port = 8000;
const app = express();

// ✅ Proper CORS Configuration
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true, // Optional: use only if sending cookies/auth headers
}));

app.use(express.json());

// Here Api Routes Create 
app.use('/api', UserRoutes);
app.use('/api', ProductRoutes);
app.use('/api', OrderRoutes);
app.use('/api', CartRoutes);

app.listen(port, () => {
  console.log('✅ Server is running on port', port);
});
