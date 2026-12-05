import { NextFunction, RequestHandler,Request,Response } from "express";
import { jwtHelpers } from "../utils/jwtHelpers";
import { JwtPayload } from "jsonwebtoken";

const verifyToken:RequestHandler = async(req, res, next)=>{
    const authHeader = req.headers.authorization
    if(!authHeader){
        throw new Error("access denied! token not found")
    }
    try{
        const decoded = jwtHelpers.verifyToken(authHeader)
        console.log("decoded", decoded)
        req.user = decoded as JwtPayload
         next()
    }catch{
        throw new Error("Invalid or expired")
    }
   
}

const authorizedRoles = (...roles: string[])=>{
return (req: Request, res: Response, next: NextFunction)=>{
    if(!req.user || ! roles.includes(req.user.role)){
throw new Error("Forbidden: you do not have access!")
    }
    next()
}

}

export const authMiddleware = {verifyToken, authorizedRoles}