/**
 * function takes an array as parameter
 * give me the average of the odd numbers in the array
 */

function oddAverage(numbers){
    let odds = [];
    for(const number of numbers){
        if( number % 2 === 1){
            odds.push(number)
        }
    }

        // odds is the array that contains only the odd numbers 
        // console.log(odds)
        let sum = 0;
        for(const number of odds){
            sum = sum + number;
        }

        const count = odds.length;
        console.log(sum, count);
        const avg = sum / count;
        return avg;
    

}

// Even average 
function evenAverage(numbers){
    const evenNum = [];
    for(const number of numbers){
        if(number % 2 === 0){
            evenNum.push(number);
        }
    }

    let sumOfEven = 0;
    for(const even of evenNum){
        sumOfEven = sumOfEven + even;
    }

    const count = evenNum.length;
    const evenAvg = sumOfEven / count;
    return evenAvg;
}

const numbers = [42, 24, 23, 59, 25, 44, 7];

// odd average 
// const avg = oddAverage(numbers);
// console.log(" Average of the odd number is " + avg);

// even average 
const evenAvg = evenAverage(numbers);
console.log("Even average number is " + evenAvg);
