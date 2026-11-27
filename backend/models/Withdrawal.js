import mongoose from 'mongoose'

const withdrawalSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
        amount: {
            type: Number,
            required: true,
            min: 1
        },
        currency: {
            type: String,
            default: 'inr'
        },
        status: {
            type: String,
            enum:['pending','rejected','processing','paid'],
            default: 'pending',
            index:true
        },
        payoutSnapshot:{
            accountHolderName:String,
            bankName:String,
            accountLast4: String,
            ifsc:String,
            upiId:String
        },
        adminNotes:{
            type:String,
            default:'',
            trim:true
        },


    },{timestamps:true}
);

const withdrawal = mongoose.model('withdrawal', withdrawalSchema);

export default withdrawal;