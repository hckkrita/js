// function Person(name, age){
//     this.name = "John";
//     this.age= 25;
// }
// let john = new Person("John", 25);
// console.log(john.name);

//callback function
// function greet(name, callback){
//     callback(name);
// }
// greet("John", sayName);

// function sayName(name){
//     console.log("Hello,"+ name);
// }


// function add(a, b, callback){
//     c=a+b;
//     console.log(c);
//     callback(a,b);

// }
// add(4,8,sub);
// function sub(a,b){
//     c=a-b;
//     console.log(c);
// }

//promise
// const promise= new Promise(resolve, reject) =>{
//     const sum = 10;
//     if (sum == 10){
//         resolve("Success");
//     }else{
//         rejest("Error");
//     }
// };
// promise
// .then(message)=>{
//     console.log(message);
// }

// const promise= new Promise((resolve, reject) =>{
//     const a= 2;
//     const b= 1;
//     const sub=a-b;
//     if (sub <5){
//         resolve("Success");
//     }
//     else{
//         reject("Error");
//     }
// });
// promise
//     .then((message)=>{
//         console.log(message);
// });

//1. Write a JavaScript function add that takes two numbers as arguments and returns their sum. Provide an example of calling this function with two numbers.

// function add(a, b, callback){

//     callback (a,b);
// }
// add(3, 4, sum);

// function sum(a, b){
//     sum= a+b;
//     console.log(sum);
// }

//2. Write a JavaScript function getFirstElement that takes an array as an argument and returns the first element of the array. Provide an example with an array of your choice.

// function getFirstElement(array, callback){
//     let result= array[0];
//     callback(result);
// }
// getFirstElement([8,6,4,7,8], result=>{
//     console.log(result);
// });

//3. Define a JavaScript object person with properties name, age, and city. Write a function getPersonInfo that takes this object and returns a string with the person's details in the format ";Name: [name], Age: [age], City: [city]".

// let person={
//     name:"Ram",
//     age: 23,
//     city:"Kathmandu"
// };

// function getPersonInfo(person, callback){
//    let result= `Name:${person.name}, Age:${person.age}, City:${person.city}`
//    callback(result);

// }
// getPersonInfo(person,(result)=>{
//     console.log(result);
// })

//4. Write a JavaScript function toUpperCase that takes a string as an argument and returns the string in all uppercase letters. Provide an example with a sample string.
// function toUpperCase(string1, callback){
//     let result= string1.toUpperCase();
//     callback(result);
// }

// toUpperCase("welcome", (result)=>{
//     console.log(result);
// })

//5. Write a JavaScript function multiply that takes two numbers as arguments and returns their product. Provide an example of calling this function with two numbers.
// function multiply(no1, no2, callback){
//     let pro= no1*no2;
//     callback(pro);
// }

// multiply(2,2,(pro)=>{
//     console.log(pro);
// })

//6. Write a JavaScript function getLastElement that takes an array as an argument and returns the last element of the array. Provide an example with an array of your choice.
// function getLastElement(arr, callback){
//     let result= arr[arr.length-1];
//     callback(result);
// }

// getLastElement([1,6,7,3], (result)=>{
//     console.log(result);
// })

//7. Define a JavaScript object book with properties title, author, and year. Write a function getBookTitle that takes this object and returns the title of the book.
// let book = {
//     title: "The Setting Sun",
//     author: "Osamu Dazai",
//     year: 1947
// };

// function getBookTitle(book, callback) {
//     let result = book.title;
//     callback(result);
// }

// getBookTitle(book, (result) => {
//     console.log(result); 
// });

// //8. Write a JavaScript function reverseString that takes a string as an argument and returns the string reversed. Provide an example with a sample string.
// function reverseString(string1, callback) {
//     let result = string1.split("").reverse().join("");
//     callback(result);
// }

// reverseString("welcome", (result) => {
//     console.log(result); 
// });

// //9. Write a JavaScript function isEven that takes a number as an argument and returns true if the number is even and false if it is odd. Provide an example with a sample number.
// function isEven(number, callback) {
//     let result = number % 2 === 0;
//     callback(result);
// }

// isEven(6, (result) => {
//     console.log(result); 
// });

// isEven(1, (result) => {
//     console.log(result); 
// });

// //10. Write a JavaScript function sumArray that takes an array of numbers as an argument and returns the sum of all the numbers in the array. Provide an example with an array of numbers.
// function sumArray(arr, callback) {
//     let result = arr.reduce((sum, num) => sum + num, 0);
//     callback(result);
// }

// sumArray([1, 2, 3, 4], (result) => {
//     console.log(result); 
// });

// //11. Define a JavaScript object car with properties make, model, and year. Write a function getCarModel that takes this object and returns the model of the car.
// let car = {
//     make: "Toyota",
//     model: "Camry",
//     year: 2020
// };

// function getCarModel(car, callback) {
//     let result = car.model;
//     callback(result);
// }

// getCarModel(car, (result) => {
//     console.log(result); 
// })

// //
// function concatenateStrings(str1, str2, callback) {
//     let result = str1 + str2;
//     callback(result);
// }

// concatenateStrings("Hello, ", "World!", (result) => {
//     console.log(result); 
// });

// //
// function square(num, callback) {
//     let result = num * num;
//     callback(result);
// }

// square(5, (result) => {
//     console.log(result); 
// });

// //
// function findMax(numbers, callback) {
//     let result = Math.max(...numbers);
//     callback(result);
// }

// findMax([1, 2, 3, 4, 5], (result) => {
//     console.log(result); 
// });

//
// let student = {
//     firstName: "Ram",
//     lastName: "Rai",
//     grade: "A"
// };

// function getFullName(student, callback) {
//     let result = `${student.firstName} ${student.lastName}`;
//     callback(result);
// }

// getFullName(student, (result) => {
//     console.log(result); 
// });

//
// function greet(name, callback) {
//     let result = `Namaste, ${name}!`;
//     callback(result);
// }

// greet("Shyam", (result) => {
//     console.log(result); 
// });

// //
// function doubleArray(numbers, callback) {
//     let result = numbers.map(num => num * 2);
//     callback(result);
// }

// doubleArray([1, 2, 3, 4], (result) => {
//     console.log(result); 
// });

// //
// let movie = {
//     title: "Howl's Moving Castle",
//     director: "Hayao Miyazaki",
//     releaseYear: 2004
// };
// function getMovieTitle(movie, callback) {
//     let result = movie.title;
//     callback(result);
// }

// getMovieTitle(movie, (result) => {
//     console.log(result); 
// });

// //
// function getLength(str, callback) {
//     let result = str.length;
//     callback(result);
// }

// getLength("hello world", (result) => {
//     console.log(result); 
// });

// //
// function subtract(num1, num2, callback) {
//     let result = num1 - num2;
//     callback(result);
// }

// subtract(10, 5, (result) => {
//     console.log(result); 
// });

// //
// function mergeArrays(arr1, arr2, callback) {
//     let result = arr1.concat(arr2);
//     callback(result);
// }

// mergeArrays([1, 2], [3, 4], (result) => {
//     console.log(result); 
// });

// //
// let recipe = {
//     name: "Pancakes",
//     ingredients: ["Flour", "Milk", "Eggs", "Sugar"],
//     servings: 4
// };
// function getIngredientList(recipe, callback) {
//     let result = recipe.ingredients;
//     callback(result);
// }

// getIngredientList(recipe, (result) => {
//     console.log(result); 
// });

// //
// function endsWith(str, char, callback) {
//     let result = str.endsWith(char);
//     callback(result);
// }

// endsWith("hello", "o", (result) => {
//     console.log(result); 
// });
// endsWith("hello", "a", (result) => {
//     console.log(result); 
// });

// //
// function divide(num1, num2, callback) {
//     let result = num1 / num2;
//     callback(result);
// }

// divide(10, 2, (result) => {
//     console.log(result); 
// });

// //
// function removeFirstElement(array, callback) {
//     let result = array.slice(1);
//     callback(result);
// }

// removeFirstElement([1, 2, 3, 4], (result) => {
//     console.log(result);
// });

// //
// let album = {
//     title: "Sacrifice",
//     artist: "The Weeknd",
//     tracks: ["Take My Breath' Sacrifice'", "ThOut Of time", "Gasoline"]
// };
// function getTrackCount(album, callback) {
//     let result = album.tracks.length;
//     callback(result);
// }

// getTrackCount(album, (result) => {
//     console.log(result); 
// });

// //
// function startsWith(str, char, callback) {
//     let result = str.startsWith(char);
//     callback(result);
// }

// startsWith("hello", "h", (result) => {
//     console.log(result); 
// });
// startsWith("hello", "a", (result) => {
//     console.log(result); 
// });

// //
// function isPositive(num, callback) {
//     let result = num > 0;
//     callback(result);
// }

// isPositive(4, (result) => {
//     console.log(result); 
// });
// isPositive(7, (result) => {
//     console.log(result); 
// });
// isPositive(-4, (result) => {
//     console.log(result); 
// });

// //
// function countElements(array, callback) {
//     let result = array.length;
//     callback(result);
// }

// countElements([1, 2, 3, 4, 5], (result) => {
//     console.log(result); 
// });

// //
// let game = {
//     name: "Fortnite",
//     genre: "Battle Royal",
//     platforms: ["PlayStation", "Xbox"]
// };
// function getPlatformList(game, callback) {
//     let result = game.platforms;
//     callback(result);
// }

// getPlatformList(game, (result) => {
//     console.log(result); 
// });