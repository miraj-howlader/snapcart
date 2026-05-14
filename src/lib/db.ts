import mongoose from "mongoose"

const mongdbUrl = process.env.MONGODB_URI
if(!mongdbUrl){
     throw new Error("MONGODB_URI is not defined in .env.local file")
}

let cached = global.mongoose
if(!cached){
    cached = global.mongoose={
        conn:null,
        promise:null
    }
}


const connectDB =async () =>{
  if(cached.conn){
    return cached.conn
  }
    if(!cached.promise){
        cached.promise=mongoose.connect(mongdbUrl).then((conn)=>conn.connection)
    }
  try {
    const conn = await cached.promise
    return conn
  } catch (error) {
    throw new Error("Failed to connect to MongoDB: " + error)
  }
}

export default connectDB