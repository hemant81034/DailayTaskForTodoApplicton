let rootEl = document.getElementById("root");
let userInEl = document.getElementById("userIn");
let msgEl = document.getElementById("msg");


function getTodoList() {
    let localStrogeData = localStorage.getItem("myList");

    if(localStrogeData === null) {
        return[];
    }
    let parseData = JSON.parse(localStrogeData);

    return parseData;
}

function onStatusChange(checkId, titleId, todoId){
 
    let mychekBox = document.getElementById(checkId);
    let myTitle = document.getElementById(titleId);


    if(mychekBox.checked) {
        myTitle.style.textDecoration = "line-through";
    }
    else {
        myTitle.style.textDecoration = "none";
    }

    for(each of todoList) {
        if(each.id === todoId) {
            if(each.isChecked === true) {  
              each.isChecked = false;
            }
            else{
                each.isChecked = true;
            }
        }
    }
}


function onDeleteTodo(todoId) {
   let myTodo = document.getElementById(todoId);
   
   rootEl.removeChild(myTodo);
}

// process No. 1
// below we are creating array of object for making our todoList
let todoList = getTodoList();


// process no. 3
//This function will execute  length of time of todoList and creates lists item show on UI
function createAndAppendTodo( todo ) {
    
    // creating ids for upcoming logics retrive it from an object which passed as an argument and receive as parameter
    let checkboxId = "chekBox" + todo.id; // chekBox1
    let titleId = "title" + todo.id; // title1
    let todoId = "todo" + todo.id;

    let listEl = document.createElement("li");
    listEl.classList.add("list-cont");
    listEl.id = todoId;
    rootEl.appendChild(listEl);

    let checkBoxEl = document.createElement("input");
    checkBoxEl.id = checkboxId;
    checkBoxEl.type = "checkbox";
    if (todo.isChecked) {
        checkBoxEl.checked = true;
    }

    // for manipulating title we need to give this chekbox an event
    checkBoxEl.onclick = function() {

        // this function will change the status of title event
        onStatusChange(checkboxId, titleId, todo.id);
    }
    listEl.appendChild(checkBoxEl);

    let labelEl = document.createElement("label");
    labelEl.classList.add("label-cont");
    labelEl.htmlFor = checkboxId;
    listEl.appendChild(labelEl);

    let titleEl = document.createElement("h4");
    titleEl.textContent = todo.title;
    titleEl.id = titleId;
    if(todo.isChecked) {
        titleEl.style.textDecoration = "line-through";
    }
    labelEl.appendChild(titleEl);

    let dltBtnEl = document.createElement("button");
    dltBtnEl.classList.add("dlt-btn");
    dltBtnEl.onclick = function() {
        onDeleteTodo(todoId);
    }
    labelEl.appendChild(dltBtnEl);

    //<i class="fa-solid fa-trash"></i>
    let iconEl = document.createElement("li");
    iconEl.classList.add("fa-solid", "fa-trash");
    dltBtnEl.appendChild(iconEl);
    
}

// process No. 2
// Here we are iterating todoList and calling createAndAppendTodo for creating UI
for(each of todoList) {
   createAndAppendTodo(each);
}

function onAddTodo() {
    let usrInVal = userInEl.value;
    let uniqueId = todoList.length + 1;
    
    if(usrInVal === "" ) {
        msgEl.textContent = "Please provide value";
    } 
    else {
    let newTodo = {
        id : uniqueId,
        title : usrInVal,
        isChecked : false,
    };
    createAndAppendTodo(newTodo);

    todoList.push( newTodo );
    }
    userInEl.value = "";
}

function onSaveTodoList() {

    let stringiFyTodo = JSON.stringify(todoList);

    localStorage.setItem("myList", stringiFyTodo);

}