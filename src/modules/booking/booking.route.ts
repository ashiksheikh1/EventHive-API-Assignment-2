import { Router } from "express";
import { BookingController } from "./booking.controller";

const bookingRouter = Router();

bookingRouter.post("/",BookingController.createBooking)
// bookingRouter.get("/",)
// bookingRouter.delete("/",)

export default bookingRouter;