import { timeToMinutes } from "./time.js";

export const timeoverlap = ( firstStart, firstEnd, secondStart, secondEnd)=>{
    return timeToMinutes(firstStart) < timeToMinutes(secondEnd)
    && timeToMinutes(firstEnd) > timeToMinutes(secondStart)
};

