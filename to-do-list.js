
const input = document.getElementById("todo-input");
const button = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

button.onclick = function () {

    let task = input.value;

    if (task === "") {
        alert("Enter a task");
        return;
    }

    let li = document.createElement("li");
    li.textContent = task;

    let del = document.createElement("button");
    del.textContent = "Delete";

    del.onclick = function () {
        li.remove();
    };

    li.appendChild(del);
    list.appendChild(li);

    input.value = "";
};
// let x = getElementById;
// if(x===UpperCase){
//     alert("enter the task IN small letter only ")
//     return;
// };

