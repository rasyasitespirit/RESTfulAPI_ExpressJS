const express = require('express');
const pRoute = require('./routes/ProductRoute');
const pcRoute = require('./routes/ProductCategoryRoute');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/api/', pRoute);
app.use('/api/', pcRoute);

app.get('/', (request, response) => {
    response.status(200).json({ msg: "Index route API Product!" });
});

app.listen(8085, () => {
    console.log('Server berjalan di port 8085');
});