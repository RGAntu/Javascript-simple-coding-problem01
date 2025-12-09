// 1.609 kilometers equal 1 mile

function mileToKiloMeter(mile){
const kilo = mile * 1.60934;
// const kilo = mile * parseInt(1.60934);
return kilo;
}

const result = mileToKiloMeter(10);
// console.log(result + " KiloMeters");


// km to miles convert
// Key Formulas:
// Miles = km × 0.621371
// Miles = km / 1.609344 

function kmToMiles(kilometers){
    const miles = kilometers * 0.621371;
    // const miles = kilometers / 1.609344;
    return miles;
}

const convertMiles = kmToMiles(10);
console.log(convertMiles);