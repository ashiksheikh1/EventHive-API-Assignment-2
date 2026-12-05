
import pool from "./db";

const createTableQuery = `
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'attendee'
      CHECK (role IN ('attendee', 'organizer')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS events (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    date TIMESTAMP NOT NULL,
    location VARCHAR(255) NOT NULL,
    total_seats INT NOT NULL CHECK (total_seats > 0),
    available_seats INT NOT NULL,
    price DECIMAL(10,2) NOT NULL CHECK (price >= 0),
    organizer_id INT NOT NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_events_organizer
      FOREIGN KEY (organizer_id)
      REFERENCES users(id)
      ON DELETE CASCADE,

    CONSTRAINT chk_available_seats
      CHECK (
        available_seats >= 0
        AND available_seats <= total_seats
      )
  );
  
 CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    event_id INTEGER NOT NULL
        REFERENCES events(id) ON DELETE CASCADE,

    attendee_id INTEGER NOT NULL
        REFERENCES users(id),
    tickets_booked INTEGER NOT NULL
        CHECK (tickets_booked > 0),

    total_price DECIMAL(10, 2) NOT NULL
        CHECK (total_price >= 0),

    status VARCHAR(20) NOT NULL DEFAULT 'confirmed'
        CHECK (status IN ('confirmed', 'cancelled')),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`;

export const initDatabase = async () => {
  await pool.query(createTableQuery);
  console.log("Database tables created successfully");
};



//   CONSTRAINT fk_events_organizer
//       FOREIGN KEY (organizer_id)
//       REFERENCES users(id)
//       ON DELETE CASCADE,

//     CONSTRAINT chk_available_seats
//       CHECK (
//         available_seats >= 0
//         AND available_seats <= total_seats
//       )

// event_id INTEGER NOT NULL
//         REFERENCES events(id) ON DELETE CASCADE,