const express = require('express');
const app = express();
const cors = require('cors');
const port = process

app.get('/', (req, res) => {
    res.send('Hello World!');
});
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});


