import { RequestHandler } from "express";
import { eventsService } from "./events.service";

const createEventsBody: RequestHandler= async(req, res)=>{
 try{
       const result = await eventsService.createEvents(req.body)
console.log("rwesfsd",{result})
         res.status(201).json({
            success: true,
            message: "events created Successfully",
            data: result,
         })
    }catch(error: any){
     res.send({
        message: error instanceof Error ? error.message : "Something went wrong",
     data:error,
     })
    }
}

const getEvents: RequestHandler= async(req, res)=>{
 try{
       const result = await eventsService.getEvents(req.query.search as string)
// console.log("rwesfsd",{result})
         res.status(200).json({
            success: true,
            message: "Events retrieved successfully",
            data: result,
         })
    }catch(error: any){
     res.send({
        message: error instanceof Error ? error.message : "Something went wrong",
     data:error,
     })
    }
}


const updateEventsController: RequestHandler= async(req, res)=>{
 try{
   const id = req.params.id
       const result = await eventsService.updateEvents(id as string, req.body)

         res.status(200).json({
            success: true,
            message: "events update Successfully",
            data: result,
         })
    }catch(error: any){
     res.send({
        message: error instanceof Error ? error.message : "Something went wrong",
     data:error,
     })
    }
}

// delete event ..........

const deleteEventsController: RequestHandler= async(req, res)=>{
 try{
   const id = req.params.id
       const result = await eventsService.deleteEvents(id as string)
         res.status(200).json({
            success: true,
            message: "events delete Successfully",
            data: result,
         })
    }catch(error: any){
     res.send({
        message: error instanceof Error ? error.message : "Something went wrong",
     data:error,
     })
    }
}
// get SINGLE Event...........
const getSingleEventsController: RequestHandler= async(req, res)=>{
 try{
   const id = req.params.id
       const result = await eventsService.singleEvent(id as string)
         res.status(200).json({
            success: true,
            message: "get single events Successfully",
            data: result,
         })
    }catch(error: any){
     res.send({
        message: error instanceof Error ? error.message : "Something went wrong",
     data:error,
     })
    }
}



export const eventsController = {
createEventsBody,
getEvents,
updateEventsController,
deleteEventsController,
getSingleEventsController
}