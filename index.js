const express = require('express')
const app = express()

app.use(express.json())

const carRoutes = require('./routes/carRoutes')
const userRoutes = require('./routes/userRoutes')

app.use('/users', userRoutes);
app.use('/cars', carRoutes)

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`server ready at http://localhost:${PORT}`);
})

