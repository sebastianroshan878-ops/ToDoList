const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function(){

let task = input.value.trim();

if(task === ""){
alert("Enter a task");
return;
}

let li = document.createElement("li");

let span = document.createElement("span");
span.textContent = task;

let buttons = document.createElement("div");

let doneBtn = document.createElement("button");
doneBtn.innerHTML = "✓";
doneBtn.className = "btn btn-success btn-sm";

doneBtn.onclick = function(){
span.classList.toggle("completed");
};

let deleteBtn = document.createElement("button");
deleteBtn.innerHTML = "🗑";
deleteBtn.className = "btn btn-danger btn-sm ms-2";

deleteBtn.onclick = function(){
li.remove();
};

buttons.appendChild(doneBtn);
buttons.appendChild(deleteBtn);

li.appendChild(span);
li.appendChild(buttons);

taskList.appendChild(li);

input.value = "";

});