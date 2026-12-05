import { resolve } from "dns";
import pool from "../../config/db";
import { IEvents } from "./event.interface";

const createEvents = async(payload: IEvents)=>{
const {title,description,category,date,location,total_seats,
  available_seats,price,organizer_id} = payload
  const result = await pool.query(`
    
    INSERT INTO events (title,description,category,date,location,total_seats,
  available_seats,price,organizer_id) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING * `, [title,description,category,date,location,total_seats,
  available_seats,price,organizer_id]
);
return result.rows[0]
}

// getEvents..............

const getEvents = async(search: string)=>{
  let sql = `SELECT * FROM events`;
  let params:any[]= [];
  if(search){
    sql=`SELECT * FROM events WHERE title ILIKE $1 or description ILIKE $1`
    params = [`%${search}%`]
  }
     const result = await pool.query(sql, params
);
return result.rows;  
}

const updateEvents = async (
  id: string,
  payload: Partial<IEvents>
) => {

  const {
    title,
    description,
    category,
    date,
    location,
    total_seats,
    available_seats,
    price,
    organizer_id
  } = payload;

  const result = await pool.query(
    `
    UPDATE events
    SET
      title = COALESCE($1, title),
      description = COALESCE($2, description),
      category = COALESCE($3, category),
      date = COALESCE($4, date),
      location = COALESCE($5, location),
      total_seats = COALESCE($6, total_seats),
      available_seats = COALESCE($7, available_seats),
      price = COALESCE($8, price),
      organizer_id = COALESCE($9, organizer_id)
    WHERE id = $10
    RETURNING *
    `,
    [
      title ?? null,
      description ?? null,
      category ?? null,
      date ?? null,
      location ?? null,
      total_seats ?? null,
      available_seats ?? null,
      price ?? null,
      organizer_id ?? null,
      id
    ]
  );

  return result.rows[0];
};

// delete events...........

const deleteEvents =async(id:string)=>{
  const result = await pool.query(`DELETE FROM events WHERE id=$1`, [id])
  return result.rows;
}
//get single event details ...
const singleEvent =async(id:string)=>{
  const result = await pool.query(`SELECT * FROM events WHERE id=$1`, [id])
console.log(result.rows[0])
if(result.rows.length < 1){
    const error = new Error(`Not Found single event`)
  error.statusCode = 404;
  throw error
}
return result.rows[0]
}
export const eventsService = {
    createEvents,
    getEvents,
    updateEvents,
    deleteEvents,
    singleEvent
} 