// import {connect} from "mongoose"
// import env from "dotenv"

// env.config()
// const dbConnect=async()=>{
//     try{
//        const {connection}=await connect(process.env.MONGO_URL,{
//         dbName:"LMS"
//        })
//        const db=connection.db.databaseName
//        console.log("connected",db);
       
//     }catch(err){
//           console.log(err);
          
//     }

// }

// export default dbConnect

import { connect } from "mongoose";
import env from "dotenv";

env.config(); // <-- must be first

const dbConnect = async () => {
  try {
    console.log("MONGO_URL:", process.env.MONGO_URL); // debug line
    const { connection } = await connect(process.env.MONGO_URL, {
      dbName: "LMS"
    });
    console.log("connected", connection.db.databaseName);
  } catch (err) {
    console.log("Database connection error:", err);
  }
};

export default dbConnect;

