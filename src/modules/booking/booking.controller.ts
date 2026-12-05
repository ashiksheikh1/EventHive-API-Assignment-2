import { Request, Response } from "express";

const createBooking = async (req: Request, res: Response) => {
  try {
    res.status(201).json({
      success: true,
      message: "Booking created successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};

export const BookingController = {
  createBooking,
};