const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/todo', require('./routes/todo'));
app.use('/api/supermarket', require('./routes/supermarket'));
app.use('/api/ebook', require('./routes/ebook'));
app.use('/api/bank', require('./routes/bank'));

const PORT = 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
