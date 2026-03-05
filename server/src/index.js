import dotenv from "dotenv"
import app from "./app.js"
import { connectDB } from "./config/database.js";

dotenv.config({
    path: './.env'
});
 

const startServer = async ()=>{
    try {
        console.log("MONGODB_URI:", process.env.MONGODB_URI);
        console.log("yha tak aya1?");
        await connectDB();
        console.log("yha tak aya2?");
        
        app.on("error", (error)=>{
            console.log("Error", error);
            throw error;
        });

        app.listen(process.env.PORT || 8080, ()=>{
            console.log("server is running at", process.env.PORT);
            
        })

    } catch (error) {
        console.log("Error", error); 
    }
}

startServer(); 