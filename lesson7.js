//async/await
// function fetchData(){
//     return new Promise((resolve)=>{
//         setTimeout(() =>{
//             resolve("Data feached!");
//         }, 1000);
//     });
// }

// async function getData(){
//     const data = await fetchData();
//     console.log(data); //logs:"DataFetched!" after 1 sec
// }

// getData();

//find
//const numbers=[10, 20, 30, 40, 50];

// const getNumber=numbers.find((number) =>{
//     return number>30;
// });
// console.log(getNumber);

//filter
// const filteredNumber= numbers.filter(num => num> 30);
// console.log(filteredNumber);

//map
// const squaredNumbers= numbers.map(num=> num-2);
// console.log(squaredNumbers);

//spread-- for expansion
// const arr=[1,2,3];
// const newArr= [5, 6, arr[0], arr[1], arr[2]];
// console.log(newArr);

// const arr=[1,2,3];
// const newArr= [5, 6, ...arr];
// console.log(newArr);

//coping 
// const oriArr=[1,2,3];
// const copyArr= [...oriArr];
// console.log(copyArr);

//merging
// const obj1={a:1, b:2};
// const obj2={c:3, d:4};
// const mergeObj= {...obj1, ...obj2};
// console.log(mergeObj);

// const array1=[1,2,3];
// const array2= [4,5,6];
// const combinedArray=[...array1, ...array2];
// console.log(combinedArray);

//Rest-- for constraction
//slice-- 
// const arr= [1,2,3,4,5];
// const first = arr[0];//extracting the first element
// const rest= arr.slice(1);// collecting the rest of the element

// console.log("first element", first);
// console.log("rest of the element", rest);

//rest
// const arr= [1,2,3,4,5,6,7,8,9,10];
// const [a,...rest]= arr;
// console.log(a);
// console.log(rest);

//destructuring
// const arr=[1,2,3,4,5];
// const[a,b,... rest]= arr;
// console.log(a)
// console.log(b)
// console.log(rest)

//reduce method
// function add(...numbers){
//     return numbers.reduce((sum, num)=> sum+num,0)
// }
// console.log(add(1,2,3));
// console.log(add(4,5,6));

// function mul(...numbers){
//     return numbers.reduce((pro, num)=> pro*num,1)
// }
// console.log(mul(1,2,3));
