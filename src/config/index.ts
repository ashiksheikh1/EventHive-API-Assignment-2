import dotenv from "dotenv";
import { createConnection } from "net";
import path from "path";

dotenv.config({path:path.join(process.cwd(), ".env")})

const config={
    port: process.env.PORT,
    nodEnv: process.env.NODE_ENV,
   Connection_string: process.env.DATABASE_URL,
    jwt_secret: process.env.JWT_SECRET,

}
export default config;