let pageTitle = document.getElementById("page-title");
let inputField = document.getElementById("input-field");
let submitButton = document.getElementById("submit-button");
let output = document.getElementById("output");
let errorText = document.getElementById("error-text");
let itemList = document.getElementById("item-list");

let count = 0;

submitButton.addEventListener("click", function() {
let taskText = inputField.value;
if (taskText === ""){
output.textContent = "Please enter a task.";
return;
}

let listItem = document.createElement("li");
let taskSpan = document.createElement("span");
taskSpan.textContent = taskText;

let noteInput = document.createElement("input");
noteInput.type = "text";
noteInput.placeholder = "Add a note...";

let deleteButton = document.createElement("button");
deleteButton.textContent = "Delete";

listItem.appendChild(taskSpan);
listItem.appendChild(noteInput);
listItem.appendChild(deleteButton);
itemList.appendChild(listItem);

count++;
errorText.textContent = count;
output.textContent = "Task added successfully!";
inputField.value = '';

deleteButton.addEventListener("click", function() {
listItem.remove();
count--;
errorText.textContent = count;
output.textContent = "Task deleted.";

});
});