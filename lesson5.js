//1. Write a function that takes two parameters and returns their sum.

function sum(a,b){
    return a+b;
}
console.log(sum(1,2));

//2. Create a function that calculates the average of an array of numbers.

function average(arr){
    let sum=0;
    for(let i=0; i<arr.length; i++){
        sum+=arr[i];
    }
    return sum/arr.length;
}

console.log(average([1,2]));

//3. Write a function that checks if a given number is even or odd.

function isEven(num){
    if(num%2===0){
        return "even";
    }
    else{
        return "odd";
    }
}

console.log(isEven(5));

//4. Create a function that reverses a string.

function reverse(str){
    let newStr='';
    for(let i=str.length-1; i>=0; i--){
        newStr+=str[i];
    }
    return newStr;
}

console.log(reverse('hello'));

//5. Write a function that finds the maximum value in an array of numbers.

function max(arr){
    let max=arr[0];
    for(let i=1; i<arr.length; i++){
        if(arr[i]>max){
            max=arr[i];
        }
    }
    return max;
}

console.log(max([1,2,3,4,5]));

//6. Create a function that converts Celsius to Fahrenheit.

function celsiusToFahrenheit(celsius){
    return celsius*9/5+32;
}

console.log(celsiusToFahrenheit(100));

//7. Write a function that generates a random number between a given minimum and maximum.

function random(min,max){
    return Math.floor(Math.random()*(max-min+1)+min);
}

console.log(random(1,10));

//8. Create a function that checks if a string is a palindrome.

function palindrome(str){
    let newStr='';
    for(let i=str.length-1; i>=0; i--){
        newStr+=str[i];
    }
    if(str===newStr){
        return true;
    }
    else{
        return false;
    }
}

console.log(palindrome('mom'));

//9. Write a function that capitalizes the first letter of each word in a sentence.

function capitalize(str){
    let newStr='';
    for(let i=0; i<str.length; i++){
        if(i===0){
            newStr+=str[i].toUpperCase();
        }
        else{
            newStr+=str[i];
        }
    }
    return newStr;
}

console.log(capitalize('hello world'));

//10. Create a function that returns the factorial of a given number.

function factorial(num){
    let fact=1;
    for(let i=1; i<=num; i++){
        fact*=i;
    }
    return fact;
}

console.log(factorial(5));

//11. Write a function that counts the number of occurrences of a specific element in an array.

function count(arr,num){
    let count=0;
    for(let i=0; i<arr.length; i++){
        if(arr[i]===num){
            count++;
        }
    }
    return count;
}

console.log(count([1,1,2,1,2,1,2],2));

//12. Create a function that checks if a given year is a leap year.

function isLeapYear(year){
    if(year%4===0 && year%100!== 0 || year%400===0){
        return true;
    }
    else{
        return false;
    }
}

console.log(isLeapYear(2020));

//13. Write a function that merges two arrays and returns the sorted result.

function merge(arr1,arr2){
    let newArr=[];
    for(let i=0; i<arr1.length; i++){
        newArr.push(arr1[i]);
    }
    for(let i=0; i<arr2.length; i++){
        newArr.push(arr2[i]);
    }
    newArr.sort();
    return newArr;
}

console.log(merge([1,2,3],[4,5,6]));

//14. Create a function that converts a number to its Roman numeral representation.

function romanNum(num){
    const romanMap= [
        {value: 1000, numeral: 'M'},
        {value: 900, numeral: 'CM'},
        {value: 500, numeral: 'D'},
        {value: 400, numeral: 'CD'},
        {value: 100, numeral: 'C'},
        {value: 90, numeral: 'XC'},
        {value: 50, numeral: 'L'},
        {value: 40, numeral: 'XL'},
        {value: 10, numeral: 'X'},
        {value: 9, numeral: 'IX'},
        {value: 5, numeral: 'V'},
        {value: 4, numeral: 'IV'},
        {value: 1, numeral: 'I'}
        
    ]
    let romNum= '';
    for (const {value, numeral} of romanMap){
        while (num >= value) {
            romNum += numeral;
            num -= value;
        }
    }
    return romNum;
}
console.log(romanNum(20));

//15. Write a function that finds the second smallest element in an array of numbers.
function secSmallest(arr) {
    let smallest = Infinity;
    let secSmallest = Infinity;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < smallest) {
            secSmallest = smallest;
            smallest = arr[i];
        } else if (arr[i] < secSmallest && arr[i] !== smallest) {
            secSmallest = arr[i];
        }
    }
    return secSmallest;
}

console.log(secSmallest([1, 2, 3, 4, 5]));


//16. Create a function that calculates the area of a circle given its radius.

function area(radius){
    return Math.PI*radius**2;
}
console.log(area(4))

//17. Write a function that truncates a string if it exceeds a specified length and appends "..." to the end.

function truncate(str, max){
    return str.length> max? str.slice(0, max) + '...' : str;
}
console.log(truncate('truncate',4));

//18. Create a function that checks if a given string contains only digits.

function onlyDigits(str){
    return/^\d+$/.test(str);
}
console.log(onlyDigits('32423'));

//19. Write a function that removes all falsy values (false, null, 0, "", undefined, and NaN) from an array.

function falseValue(array){
    return array.filter(Boolean);
}
console.log(falseValue([false, 1, "", 0, null, 8]));

//20. Create a function that generates a new array with unique values from a given array.

function unique(arr){
    return[...new Set(arr)];
}
console.log(unique([9,8,8,7,6,6]));