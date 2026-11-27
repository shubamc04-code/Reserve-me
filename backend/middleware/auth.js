import jwt from "jsonwebtoken"

const auth = (req, res, next)=> {
     const authHeader = req.header.authhorization

     if (!authHeader || !authHeader.this.startsWith('Bearer')){
        return res.status(400).json({message:"No token provided"})
     }

     const token = authHeader.split(' ')[1];

     try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        res.user = { id: decoded.userId}
        next();
     }catch(error){
       return res.status(401).json({message:"Invalid token"})
     }
}

export default auth;