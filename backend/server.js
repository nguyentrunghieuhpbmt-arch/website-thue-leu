const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
const PORT = 3000;


connectDB();

app.use(cors());
app.use(express.json());


const thietBiRoutes = require('./routes/thietBiRoutes');
app.use('/api/thiet-bi', thietBiRoutes);

app.listen(PORT, () => {
    console.log(`Server Backend đang chạy tại http://localhost:${PORT}`);
});