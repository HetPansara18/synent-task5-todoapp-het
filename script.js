let input = document.getElementById("taskInput");

let list = document.getElementById("taskList");

let count = document.getElementById("count");



let tasks = JSON.parse(localStorage.getItem("tasks")) || [];



showTasks();





function addTask(){


    if(input.value === ""){

        alert("Please enter task");

        return;

    }



    let task = {

        text:input.value,

        completed:false

    };



    tasks.push(task);



    input.value="";



    saveTask();

    showTasks();


}







function showTasks(){


    list.innerHTML="";



    tasks.forEach(function(task,index){



        let li=document.createElement("li");



        if(task.completed){

            li.classList.add("completed");

        }



        li.innerHTML=
        `
        <span onclick="completeTask(${index})">
        ${task.text}
        </span>


        <b class="delete" onclick="deleteTask(${index})">
        X
        </b>
        `;


        list.appendChild(li);



    });



    count.innerHTML =
    "Total Tasks : " + tasks.length;



}







function completeTask(index){


    tasks[index].completed =
    !tasks[index].completed;


    saveTask();

    showTasks();


}







function deleteTask(index){


    tasks.splice(index,1);



    saveTask();


    showTasks();


}








function saveTask(){


    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );


}