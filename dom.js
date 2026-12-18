let titleElement=document.getElementById("title");
console.log(titleElement.textContent);

let readingParagraph=document.getElementsByClassName("content");
console.log(readingParagraph);

const listItemElements=document.getElementsByTagName('li');
console.log(listItemElements.length);

// titleElement.textContent="Hello, OpenAI";
let content=titleElement.textContent;
content= "hello, chatgpt";
console.log(content);

// const paragraphElement= document.querySelector('.content');
// paragraphElement.innerHTML="This is a <strong>modified</strong> paragraph"
// console.log(paragraphElement);

// const paragraphElement=document.querySelectorAll('.content');
// paragraphElement[0].innerHTML="This is a <strong>modified</strong> paragraph"
// paragraphElement[1].innerHTML="This is a <strong>modified</strong> paragraph"
// console.log(paragraphElement);

const paragraphElement=document.querySelectorAll('.content');
const newcontent="This is a <strong>modified</strong> paragraph"

// for(let i=0; i<paragraphElement.length; i++){
//     paragraphElement[i].innerHTML=newcontent;
// }
for(i in paragraphElement){
    console.log(paragraphElement[i].innerHTML="hello world")
}

var inputElement = document.getElementById("myInput");
console.log(inputElement.type);
console.log(inputElement.value);

inputElement.value="New Value";
console.log(inputElement.value);

//using getsttribute and set attribute
var inputElement=document.getElementById("myInput");
console.log(inputElement.getAttribute("value"));

inputElement.setAttribute("value","Sahira Donkeyni");
console.log(inputElement.getAttribute("value"));

//hasattribute

if(inputElement.hasAttribute("text")){
    console.log("has");
}else{
    console.log("not");
}

//ass: responsive nav bar, html form, ques