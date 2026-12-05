import pool from "../../config/db";
import { IBooking } from "./booking.interface";

const createBooking= async(payload: IBooking)=>{
const {event_id,attendee_id,tickets_booked,total_price,status} = payload
  const result = await pool.query(`
    INSERT INTO events (event_id,attendee_id,tickets_booked,total_price,status) VALUES($1, $2, $3, $4, $5, $6) RETURNING * `, [event_id,attendee_id,tickets_booked,total_price,status]
);
return result.rows[0]
}

export const bookingService = {
    createBooking
   
} 