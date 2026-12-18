const inputBox= document.getElementById("input-box");
const listContainer=document.getElementById("add-list");

function addTask(){
    let li=document.createElement("li");
    li.innerHTML=inputBox.value;
    listContainer.appendChild(li);
    span.innerHTML="\u00d7";
    li.appendChild(span);

    
}
inputBox.value="";