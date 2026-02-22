const jwt = require('jsonwebtoken');
const statusCode = require('../helper/statusCode');

const authCheck = async (req,res,next)=> {
    const token  = req.body?.token || req.query?.token|| req.headers['x-access-token'] || req.headers['authorization'];
    if(!token){
        return res.status(statusCode.BAD_REQUEST).json({
            success: false,
            message: 'token is required for authentication'
        })
    }
    try{
      const decoded =  jwt.verify(token,process.env.JWT_SECRET_KEY);
      req.user = decoded;
    }
    catch (err){
        return res.status(statusCode.BAD_REQUEST).json({
            success: false,
            message: 'invalid token',
        })
    }
    return next();

}

module.exports = authCheck;