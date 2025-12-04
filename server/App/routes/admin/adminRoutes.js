const express = require("express")
const { adminView } = require("../../controllers/admin/adminController")
const adminRoutes = express.Router()

adminRoutes.get("/view", adminView)

module.exports = { adminRoutes }