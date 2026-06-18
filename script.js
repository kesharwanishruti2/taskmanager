let input = document.querySelector(".input-section input");
let btn = document.querySelector(".input-section button")
let task = document.querySelector(".task-list");
let stats = document.querySelector(".stats")
let filterBtns = document.querySelectorAll(".filter button");
 let editMode = false;
      let  currentTask = null;

btn.addEventListener("click",()=>{
let taskl = input.value.trim();
    if(taskl === ""){
        alert("Enter a Task");
        return;
    }
    if(editMode&& currentTask){
 currentTask.querySelector("h3").textContent = taskl;
   editMode = false;
    currentTask = null;

    input.value = "";
    return;

    }

  const task1 = document.createElement("div");
task1.classList.add("task-container");

task1.innerHTML = `
    <div class="task-header">
        <input type="checkbox">
        <h3>${taskl}</h3>
    </div>

    <p class="status">Status: Pending</p>

    <div class="task-actions">
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
    </div>
`;

task.appendChild(task1);
        input.value="";
        updateStats()
      
    }
    

)
task.addEventListener("click",(e)=>{
    if(e.target.classList.contains("delete-btn")){
         e.target.closest(".task-container").remove();
         console.log(e.target);
    }
   if (e.target.type === "checkbox") {

        let taskBox = e.target.closest(".task-container");
        let status = taskBox.querySelector(".status");

        if (e.target.checked) {
            status.textContent = "Status: Completed";
        } else {
            status.textContent = "Status: Pending";
        }
        updateStats()

    }
    if(e.target.classList.contains("edit-btn")){
          let taskBox = e.target.closest(".task-container");
              let taskText = taskBox.querySelector("h3");
              input.value = taskText.textContent;
            //    taskBox.remove();
             editMode = true;
    currentTask = taskBox;
    }
   

    }
);
function updateStats() {
      const totalTasks = document.querySelectorAll(".task-container").length;

   const completedTasks = document.querySelectorAll(".task-container input[type='checkbox']:checked").length;
       const pendingTasks = totalTasks - completedTasks;
    document.querySelector("#total").textContent = totalTasks;
    document.querySelector("#completed").textContent = completedTasks;
    document.querySelector("#pending").textContent = pendingTasks;

      
}
filterBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        let type = btn.textContent.trim();

        let tasks = document.querySelectorAll(".task-container");

        tasks.forEach(task => {

            let checkbox = task.querySelector("input[type='checkbox']");

            if (type === "All") {
                task.style.display = "block";
            }

            else if (type === "Completed") {
                task.style.display = checkbox.checked ? "block" : "none";
            }

            else if (type === "Pending") {
                task.style.display = !checkbox.checked ? "block" : "none";
            }

        });

    });

});