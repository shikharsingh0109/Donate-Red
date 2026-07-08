const express = require("express")
const cors = require('cors')
const bloodRoute = require('./router/bloodRoute')
const userRoute = require('./router/userRoute')
const mainRoute = require('./router/mainRoute')
const donateRoute = require('./router/donateRoute')
const connectDB = require("./helpers/db")

const app = express()
<<<<<<< HEAD
const PORT = process.env.PORT || 3000

mongoose = require('mongoose')
mongoose.set('bufferCommands', false)
connectDB()

=======
connectDB()


>>>>>>> 7f74a9e42925d675c41c2ec765978437aa95c7bf
app.use(cors());
app.use(function (req, res, next) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With,content-type');
    res.setHeader('Access-Control-Allow-Credentials', true);
    next();
})



app.use(`/`, mainRoute, bloodRoute, userRoute, donateRoute)

<<<<<<< HEAD
app.listen(PORT, '0.0.0.0', () => { console.log(`running on http://127.0.0.1:${PORT}`) })
=======
app.listen(80, () => { console.log("running on http://127.0.0.1/") })
>>>>>>> 7f74a9e42925d675c41c2ec765978437aa95c7bf
