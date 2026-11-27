import bcrypt from 'bcryptjs';
import crypto from "crypto";
import EmailOtp from '../models/EmailOtp.js';
import { sendOtpNotification } from './bookingNotification.js';
import { normalize } from 'path';

const OTP_MINUTES = 10;
const MAX_ATTEMPTS=  5 

const normalizedEmail = (email = ' ') => email.toLocaleLowerCase().trim();

const createCode = ()=> crypto.randomInt(100000,1000000).toString();

export const requestEmailOtp = async ({ email, purpose})=>{
     const normalizedEmail  = normalizedEmail (email);
     if(!normalizedEmail){
        throw new Error('Email is required');
     }

     const code = createCode();
     const codeHase = await bcrypt.hash(code,10);
     const expireAt = new Date(Date.now() + OTP_TTL_MINUTES * 60 *1000);

     await EmailOtp.deleteMany({ email: normalizedEmail, purpose, consumeAt:null });
     await EmailOtp.create({
        email: normalizedEmail,
        purpose,
        codeHase,
        expireAt,
     });
   await sendOtpNotification({
    email: normalizedEmail,
    code,
    purpose
   });  

   return {
    sent:true,
    email:normalizedEmail,
    expiresInMinutes: OTP_TTL_MINUTES,
   };
};


export const verifyEmailOtp = async ({ email, purpose, code, consume = false}) =>{
    const normalizedEmail = normalizedEmail(email);
    if(!normalizedEmail || !code){
        return{verified:false , reason :'Email and OTP are required '}
    }

   const record = await EmailOtp.findOne({
    email:normalizedEmali,
    purpose,
    consumeAt: null,
    expireAt:{ $gt: new Date()},
   }).sort({createAt:-1});

   if(!record){
    return {verified:false, reason:'OTP  expired or not found'};
   }

   if(record.attemps>= MAX_ATTEMPTS){
    return {verified: false , reason:'too many OTP attemps. Requested a new code '}
   }

   const isMatch = await bcrypt.compare(String(code).trim(), record.codehash)

   if(!isMatch){
    record.attemps +=1;
    await record.save();
    return {verified: false, reason :'Invailid OTP'}
   }
   if(consume){
    record.consumeAt = new Date();
    await record.save();
   }

   return {verified:true , email: normalizedEmail}
}