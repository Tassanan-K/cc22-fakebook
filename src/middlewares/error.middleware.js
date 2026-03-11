export default function (err, req, res, next) {
    console.log(err)
    res.status(err.status || 500)
    res.json({
        staus: err.status || 500,
        message: err.message
    })
}