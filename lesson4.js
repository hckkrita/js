//for loop
// for(let i=1; i<=10; i++){ 
//     if (i ==5){
//          continue;
//     }
//     console.log(i);
// }
// for (let i=1; i<=10; i++){
//     if (i ==5 || i ==6 || i ==7){
//         continue;
//     }
//     console.log(i);
// }

//while loop
// let i = 1;
// while (i <= 10){
//     if (i == 5){
//         i++;
//         continue;
        
//     }
//     console.log(i);
//     i++;
// }

//do while loop
// let i =1;
// do{
    // if (i ==5){
    //    i++;
    //    continue;
    // }
//     console.log(i);
//     i++;
// }
// while (i <= 10);

//using a while loop, print even numbers from 2 to 10(inclusive)in this console
// let i = 2;
// while (i <= 10){
//     if (i%2 == 0){
         //console.log(i);
//     }
//     console.log(i);
//     i+=2;
// }

//write a for loop to calculate the sum of numbers from 1 t 10.
// let sum=0;
// for(let i=1; i<10; i++){
//     sum+=i;
   
// }
// console.log(sum);

//using a while loop, find the factorial of a given number(eg 5)
// let num=3;
// let fact=1;

// while(num>0){
//   fact*=num;
//   num--;
// }
// console.log(fact);

// let num=3;
// let fact=1;

// while(num>0){
//     if (num==0){
//         fact*=1;
//     }
//     else{
//         fact=fact*num;
//     }
//     num--;
// }

// console.log(fact);

//using a while loop, print the cube of numbers from 1 to 5
// let cube= 1;

// while(cube<=5){
//     console.log(cube**3);
//     cube++;
// }

//using a while loop, find the sum of elements in an array of numbers.
let array= [1,2,3,4,5];
let sum=0;

while(array.length>0){
    sum+=array.pop();
}
console.log(sum);

//