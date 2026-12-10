const principal = 100000;   
const rate = 0.10;         
const timesCompounded = 1;  
const time = 3;              


const amount = principal * Math.pow(
    1 + rate / timesCompounded,
    timesCompounded * time
);


const compoundInterest = amount - principal;

console.log(`The compound interest after ${time} years is: ${compoundInterest.toFixed(2)}`);