/**
 * 
 * year will be a leap year if the year is divided by 4
 */

function isLeapYear(year){
    if( year % 4 === 0){
        return(true);
    }
    else{
        return(false);
    }
    
}

const leapYear = isLeapYear(2028);
console.log(leapYear)


/**
 * 
 * 1. Those year that is not divisible by 100 and if the year is divisible by 4 then it will be a leap year. 
 * 2. if the year is divisible by 400, then it is a leap year.
 * 3. else it is not a leap year
 */


function isLeapYear2(year){
    if(year % 100 !== 0 && year % 4 === 0){
        return true;
    }
    else if ( year % 100 === 0 && year % 400 === 0){
        return true;
    }

    else{
        return false;
    }
}


const leapYear2 = isLeapYear2(2099);
const leapYear3 = isLeapYear2(2400);
console.log(leapYear2, leapYear3);