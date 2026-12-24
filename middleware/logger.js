function logger(req, res){
    console.log(req.method, req.path);
    next();
}

module.exports = logger