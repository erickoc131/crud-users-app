const express = require('express');
const mongoose = require('mongoose');
const userRoutes = require('./routes/userRoutes');
const app = express();
app.use(express.json());
app.use('/api/users', userRoutes);
mongoose.connect('mongodb://localhost:27017/crud-users', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => app.listen(3000, () => console.log('Servidor corriendo en puerto 3000')))
  .catch(err => console.log(err));
