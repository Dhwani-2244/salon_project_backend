let jwt = require("jsonwebtoken");
require("dotenv").config();
let secret = process.env.JWT_SECRET;

let AuthMiddleware = (req , res, next )=>{
    let authHeader = req.headers["authorization"];
    if(!authHeader){
        return res.status(401).send({success:false , message:"Unauthorized access : Header not provide"});
    }

    let token = authHeader && authHeader.split(" ")[1];

    if (!token){
        return res.status(401).send({success:false , message : "Unauthorized access : Token not provide"});
    }

    try {
        let decoded = jwt.verify(token, secret);
        req.user = decoded;
        next();
    } catch (e) {
        return res.status(401).send ({success : false , message :"Unauthorized access : Invalid token"});
    }
}

module.exports = AuthMiddleware;