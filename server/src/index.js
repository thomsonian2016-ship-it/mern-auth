import dotenv from "dotenv"
import app from "./app.js"
import { connectDB } from "./config/database.js";

dotenv.config({
    path: './.env'
});
 

const startServer = async ()=>{
    try {
        console.log("MONGODB_URI:", process.env.MONGODB_URI);

        await connectDB();        
        
        app.on("error", (error)=>{
            console.log("Error", error);
            throw error;
        });

        const port = process.env.PORT || 8080 ; 
        app.listen(port, ()=>{
            console.log(`server is running at ${port}`);
            
        })

    } catch (error) {
        console.log("Error", error); 
    }
}

startServer(); 