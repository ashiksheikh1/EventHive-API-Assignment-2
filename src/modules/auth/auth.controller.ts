
import { RequestHandler } from "express";
import { authService } from "./auth.service";

const register: RequestHandler = async(req, res)=>{
    try{
       const result = await authService.register(req.body)
console.log({result})
         res.status(201).json({
            success: true,
            message: "User signUp Successfully",
            data: result,
         })
    }catch(error: any){
     res.send({
        message: error instanceof Error ? error.message : "Something went wrong",
     data:error,
     })
    }
}

const login : RequestHandler = async(req, res, next)=>{
    try{
        const {email, password} = req.body
        const {user, token} = await authService.login(email,password)
        res.status(201).json({
            success: true,
            message: "User signUp Successfully",
            data: {
                user,
                token
            },
         })
    }catch(error: any){
     res.send({
        message: error instanceof Error ? error.message : "Something went wrong",
     data:error,
     })
}
}
export const authController = {
    register,
    login
}