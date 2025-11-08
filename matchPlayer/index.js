
const express = require('express');
const app = express();
const gameRoutes = require('./routes/gameRoutes');

app.use('/', gameRoutes); 

const PORT = 8088; 
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
