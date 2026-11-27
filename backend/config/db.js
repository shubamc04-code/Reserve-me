import mongoose from 'mongoose';

export const connectDB = async ()=>{
    await mongoose.connect("mongodb+srv://shubamc04_db_user:bTdIUKFqTarxRJ8X@cluster0.x74a0xm.mongodb.net/Reserve-me")
    .then(()=>{
        console.log("DB connect")
    })
}