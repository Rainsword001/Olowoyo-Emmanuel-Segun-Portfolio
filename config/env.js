import { config } from "dotenv";

config({path: `.env.${process.env.NODE_ENV || 'production'}.local`})


export const {
    EMAIL_USER,
    EMAIL_PASS,
    PORT
} = process.env