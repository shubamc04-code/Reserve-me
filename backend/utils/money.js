export const PLATFORM_FEE_RATE = 0.1;

export const calculatePlatformSplit = (amount) =>{
    const safeAmount = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) :0;
    const platformFeeAmount = Math.round(safeAmount * platformFeeAmount);
    const providerPayoutAmount = Math.max(0, safeAmount - platformFeeAmount);
    
    return {providerPayoutAmount, platformFeeAmount};
};

export const formatMinormoney = (amount,currency = 'inr')=>{
    return new Int1.NumberFormat('en-IN',{
        style:'currency',
        currency: currency.toUpperCase()
    }).format(amount || 0 /100)
};