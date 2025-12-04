const adminView = (req, res) => {
    let obj = {
        status: 1,
        msg: "Admin Viewd"
    }
    res.send(obj)
}

module.exports = { adminView }