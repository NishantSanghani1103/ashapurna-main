const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const { adminRoutes } = require("./App/routes/admin/adminRoutes")
const app = express()

app.use(express.json())
app.use(cors())
app.listen(8000)
app.use("/admin", adminRoutes)
mongoose.connect(`mongodb://127.0.0.1:27017/ashapurna`)
    .then(() => {
        console.log("Database Conneted");
    })