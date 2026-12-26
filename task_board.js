const currentDay = new Date()

let daily_tasks = [];
let total_daily_tasks = []

function getTodayDate() {

    //Clear previous results
    daily_tasks = [];

    reminders.forEach(reminder => {

        let dateParts = reminder.date.split("-").map(Number);

        let year = dateParts[0];
        let month = dateParts[1];
        let day = dateParts[2];

        if (
            year === currentDay.getFullYear() &&
            month === currentDay.getMonth() + 1 &&
            day === currentDay.getDate()
        ) {
            daily_tasks.push(reminder);
        }

    });

    //Sort all tasks by time
    daily_tasks.sort((a, b) => a.time.localeCompare(b.time));
}

getTodayDate()

//Add new task
document.getElementById("add_task_button").addEventListener("click", () => {
    const form = document.getElementById("add_task_form");

    const formData = new FormData(form);

    console.log(formData)

    const task = Object.fromEntries(formData.entries());

    let new_id = create_id()

    console.log(task.task_name, task.task_time, task.task_schedule, new_id, "TESTING")

    //Task schedule
    let newTask = {

        id: Date.now(),

        title: task.task_name,

        description: "",

        date: selectedTaskDate,

        time: task.task_time,

        schedule: task.task_schedule,

        completed: false

    };

    tasks.push(newTask);
    total_daily_tasks.push(newTask)

    saveTasks();
    displayTasks();
    
    manageDisplayTask();

});

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let selectedTaskDate = new Date().toLocaleDateString("en-CA");

const taskTimeline = document.getElementById("task-timeline");
const checklistDate = document.getElementById("checklist-date");

const completedCount = document.getElementById("completed-count");
const progressPercentage = document.getElementById("progress-percentage");
const taskProgress = document.getElementById("task-progress");

let day_display_container = document.getElementById("display-container");
let daily_container = document.getElementById("daily-container");

//Change the task
function changeTask(id, changeContent){

  for(let i = 0; i < tasks.length; i++){
    if(tasks[i]["id"] === id){
      tasks[i]["title"] = changeContent["task_name"]
      tasks[i]["time"] = changeContent["task_time"]
    }
  }
}

// Delete the task
function deleteTask(id){
    console.log(id, "deleting")
  for(let i = 0; i < tasks.length; i++){
    if(tasks[i]["id"] == id){
      tasks.splice(i, 1)
      console.log("DELETED")
    }
  }

  //Also tasks too
  for(let i = 0; i < total_daily_tasks.length; i++){
    if(total_daily_tasks[i]["id"] == id){
      total_daily_tasks.splice(i, 1)
      console.log("DELETED")
    }
  }
}

//Check if task is before today
function compareDate(taskDate){
    let dateParts = taskDate.split("-").map(Number);

    let year = dateParts[0];
    let month = dateParts[1];
    let day = dateParts[2];

    if(year > currentDay.getFullYear()){
        return false
    }
    else if(year < currentDay.getFullYear()){
        return true
    }
    else if(month > currentDay.getMonth() + 1){
        return false
    }
    else if(month < currentDay.getMonth() + 1){
        return true
    }
    else if(day >= currentDay.getDate()){
        return false
    }
    else if(day < currentDay.getDate()){
        return true
    }
    return false
}

console.log(compareDate("2026-12-22"))

function dailyTaskCleanup(){
for(let i = 0; i < tasks.length; i++){
    if(tasks[i]["completed"] == true && compareDate(tasks[i]["date"])){
    }
  }
}

dailyTaskCleanup()


// Display reminders
function display_daily_tasks() {

    daily_container.innerHTML = "";

    daily_tasks.forEach(reminder => {


        let header = document.createElement("div");
        header.classList.add("task-card-header");

        // Main row
        let row = document.createElement("div");
        row.classList.add("task-row");

        //Checkbox
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = reminder.completed;

        checkbox.addEventListener("change", () => {

            reminder.completed = checkbox.checked;

            saveTasks();
            displayTasks();

        });

        // Time
        let time = document.createElement("span");
        time.classList.add("task-time");
        time.textContent = reminder.time;
        time.style.fontSize = "30px"
        time.style.color = "rgb(214, 17, 17)"

        // Card
        let card = document.createElement("div");
        card.classList.add("task-card");

        // Title
        let heading = document.createElement("h3");
        heading.textContent = reminder.title;

        // Description
        let description = document.createElement("p");
        description.textContent = "REMINDER"
        description.style.color = "rgb(234, 22, 22)"

        // Completion event
        checkbox.addEventListener("change", () => {

            let originalReminder = reminders.find(
                item => item.id === reminder.id
            );

            if (originalReminder) {

                originalReminder.completed = checkbox.checked;

                saveReminders();

                updateDailyProgress();
            }

        });

         header.append(heading, checkbox);

        // Assemble card
        card.append(header, description);

        row.append(time, card);

        taskTimeline.appendChild(row);

        daily_container.appendChild(row);

    });
}

let selectedTaskId = null;
let editTaskId = null;
const taskOptionsMenu = document.getElementById("task_options_menu");

function pushTasks(){

tasks.forEach(task => {
    if(task.date === selectedTaskDate || task.schedule == "daily"){
        total_daily_tasks.push(task) 
    }

    });

    reminders.forEach(reminder => {

        let dateParts = reminder.date.split("-").map(Number);

        let year = dateParts[0];
        let month = dateParts[1];
        let day = dateParts[2];

        if (
            year === currentDay.getFullYear() &&
            month === currentDay.getMonth() + 1 &&
            day === currentDay.getDate()
        ) {
            total_daily_tasks.push(reminder)
        }
});

}
pushTasks()
console.log(total_daily_tasks)

function displayTasks() {

    taskTimeline.innerHTML = "";

    // Only display tasks for the selected date
    let dailyTasks = total_daily_tasks.filter(task =>
        task.date === selectedTaskDate || task.schedule == "daily"
        
    );

    // Sort tasks by time
    dailyTasks.sort((a, b) =>
        a.time.localeCompare(b.time)
    );

    dailyTasks.forEach(task => {

        let row = document.createElement("div");
        row.classList.add("task-row");

        let time = document.createElement("div");
        time.classList.add("task-time");
        time.textContent = task.time;

        let card = document.createElement("div");
        card.classList.add("task-card");

        if (task.completed) {
            card.classList.add("completed");
        }

        let header = document.createElement("div");
        header.classList.add("task-card-header");

        let title = document.createElement("h3");
        title.textContent = task.title;
        title.style.fontSize = "35px"
        title.style.fontFamily ='"Newsreader", serif';

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.style.transform = "scale(2)"

        checkbox.addEventListener("change", () => {

            task.completed = checkbox.checked;

            saveTasks();
            displayTasks();
            manageDisplayTask()

        });

        checkbox.classList.add("secondary")
         checkbox.classList.add("outline")

        // Three-dot menu
        let options = document.createElement("div");
        options.classList.add("task-options");

        let optionsButton = document.createElement("button");
        optionsButton.type = "button";
        optionsButton.textContent = "⋯";
        optionsButton.classList.add("task_options_button")
        optionsButton.classList.add("secondary")
        optionsButton.class = "task_button"
        optionsButton.id = task.id
        editTaskId = task.id

        options.appendChild(optionsButton)


        checkbox.style.marginLeft = "auto"

        header.append(title, checkbox, options);

        let description = document.createElement("p");
        description.classList.add("task-description");
        description.textContent = task.description || "";

        let space = document.createElement("br")


        card.append(header, description);

        row.append(time, card);

        taskTimeline.appendChild(row);
  

        //Check if task button clicked
        optionsButton.addEventListener("click", (event) => {
            



             if(selectedTaskId == previousId && edit_menu_on == true){
      edit_menu_on = false
      taskOptionsMenu.classList.remove("active");
      return
    }
    previousId = selectedTaskId
    edit_menu_on = true





            selectedTaskId = Number(optionsButton.id);

        const option_pressed = event.target.closest(".task_options_button")
        const edit_task_button = document.getElementById("edit_task_button")

         if(!option_pressed){
            return
         }

         showMenu('task_options_menu')

  const rect = optionsButton.getBoundingClientRect();
const parentRect = taskOptionsMenu.offsetParent.getBoundingClientRect();

taskOptionsMenu.style.position = "absolute";

taskOptionsMenu.style.top =
    `${rect.bottom - parentRect.top}px`;

taskOptionsMenu.style.left =
    `${rect.right - parentRect.left - taskOptionsMenu.offsetWidth}px`;

    edit_task_button.addEventListener("click", () => {
        openTaskMenu(Number(selectedTaskId), optionsButton)
    });


     //Listener for deleteing tasks
    document.getElementById("delete_task_button")
    .addEventListener("click", () => {
        console.log("B")

        taskOptionsMenu.classList.remove("active");

        console.log("THING", task)
        deleteTask(Number(selectedTaskId))

        displayTasks()
        manageDisplayTask()

    });



        });

    });

    let display_tasks = total_daily_tasks
    // Sort tasks by time
    display_tasks.sort((a, b) =>
        a.time.localeCompare(b.time)
    );

    updateProgress(display_tasks);
}

function openTaskMenu(id, button) {

    if (controller) {
    controller.abort();
  }
  
  controller = new AbortController();


    selectedTaskId = Number(id);

    // Display the menu
    taskOptionsMenu.classList.add("active");

    const edit_task_button = document.getElementById("edit_task_button")
    //Listener for editing reminders
    let current_task = null

        let task = tasks.find(
            t => {  
                 if(t.id === selectedTaskId){
                    console.log("MATCH!!!")
                    current_task = t
                 }

            }
        );

        if(current_task == null){
            return;
        };



        // Open your existing edit form
        taskOptionsMenu.classList.remove("active");
        toggleForm('edit_task_menu', true)

        const edit_task_form = document.getElementById("edit_task_form")
        
        let edit_name = edit_task_form.querySelector("input[name = task_name]")
        let edit_time = edit_task_form.querySelector("input[name = task_time]")

        edit_name.value = current_task.title
        edit_time.value = current_task.time


    const edit_submit_button = document.getElementById("task_edit_submit_button")
    edit_submit_button.addEventListener("click", () => {

      const formData = new FormData(edit_task_form);

        const changed_task = Object.fromEntries(formData.entries());

      toggleForm('edit_task_menu', false)

        changeTask(selectedTaskId, changed_task)

        saveTasks()



        displayTasks()

        if(scroll_menu_on){
        try{
        showMenu(lastScrollMenu)
        scroll_menu_on = false
        }catch(error){
            
        }};


    }, { signal: controller.signal });

}

function updateDailyProgress() {
    console.log(total_daily_tasks)

    let total = total_daily_tasks.length;

    let completed = total_daily_tasks.filter(
        reminder => reminder.completed
    ).length;

    let percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("completed-count").textContent =
        `${completed} of ${total} completed`;

    document.getElementById("progress-percentage").textContent =
        `${percentage}%`;

    document.getElementById("task-progress").value = percentage;

    document.getElementById("completed-count").style.fontSize = "30px";
    document.getElementById("progress-percentage").style.fontSize = "30px";

    document.getElementById("task-progress").style.color = "rgb(227, 40, 40)"
    document.getElementById("task-progress").style.setProperty('--fill-color', '#f44336');
}

function updateProgress(dailyTasks) {
    console.log(dailyTasks)

    let total = dailyTasks.length;

    let completed = dailyTasks.filter(task =>
        task.completed
    ).length;

    let percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    completedCount.textContent =
        `${completed} of ${total} completed`;

    progressPercentage.textContent = `${percentage}%`;

    taskProgress.value = percentage;
    taskProgress.style.backgroundColor = "radial-gradient(circle at 30% 20%, rgba(14, 15, 96, 0.3), transparent 70%), radial-gradient(circle at 70% 80%, rgba(133, 3, 239, 0.45), transparent 60%), #050010";
    taskProgress.style.color = "radial-gradient(circle at 30% 20%, rgba(101, 13, 123, 0.3), transparent 70%), radial-gradient(circle at 70% 80%, rgba(38, 5, 65, 0.45), transparent 60%), #050010";

    taskProgress.style.setProperty('--fill-color', '#f44336');
}


function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}

checklistDate.textContent =
    new Date(selectedTaskDate + "T12:00:00")
        .toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"
        });

display_reminder();

getTodayDate();
updateDailyProgress();

saveTasks();
displayTasks();

function manageDisplayTask(){
    display_reminder();

getTodayDate();
updateDailyProgress();
updateProgress(total_daily_tasks)

saveTasks();
displayTasks();
}
