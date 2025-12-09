// 12 inch 1 feet
function inchToFeet(inch){
    const feet = inch / 12;
    return feet;
}

function inchToFeet2(inch){
    const feetFraction = inch / 12;
    const feetNumber = parseInt(feetFraction);
    const inchRemaining = inch % 12;
    const result = feetNumber + " ft " + inchRemaining + " inch";
    return result;
}



const convert = inchToFeet(68);
// console.log(convert);

const heightConvert = inchToFeet2(66);
console.log(heightConvert);