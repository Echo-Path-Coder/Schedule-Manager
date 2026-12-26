const today = new Date()
const weekday = today.getDay()

const weekdays = ["Sun", "Mon", "Tu", "Wed", "Thur", "Fri", "Sat"]

const dialog = document.getElementById("reminder_form_menu")



let id_number = JSON.parse(localStorage.getItem("id_number")) || 0;

let reminders = JSON.parse(localStorage.getItem("reminders")) || [];

console.log("saved", reminders)


function create_id(){
  id_number += 1
  localStorage.setItem("id_number", JSON.stringify(id_number));
    console.log("SAVING_ID", id_number)

  return String(id_number).padStart(3, '0');
}

let todays_date = today.getDate()
let daysInCalendarMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
let calendarDate = today.getDate()
let calendarMonth = today.toLocaleString('default', {month: "short"})

const futureDate = new Date();
futureDate.setDate(futureDate.getDate() + 7);

let calendarEndMonth = futureDate.toLocaleString('default', {month: "short"})

function getDaysInMonth(changedDays) {

    let targetDate = new Date(currentDay);

    // Move the date forward or backward
    targetDate.setDate(targetDate.getDate() + changedDays);


    // Get the number of days in the target month
    let daysInMonth = new Date(
        targetDate.getFullYear(),
        targetDate.getMonth() + 1,
        0
    ).getDate();

    console.log(daysInMonth, targetDate)

    calendarDate = targetDate.getDate()
    calendarMonth = targetDate.toLocaleString('default', {month: "short"})

    let futureDate = targetDate
futureDate.setDate(futureDate.getDate() + 7);

    calendarEndMonth = futureDate.toLocaleString('default', {month: "short"})

    return daysInMonth;
}

function sort_weekdays(returnType, changedDays){

  let sorted_weekdays = []
  let sorted_dates = []
  let starting_day = weekday
  let starting_date = calendarDate
  let daysInCurrentMonth = daysInCalendarMonth


  for(let i = 0; i < 7; i++){
    if(starting_day - 1 >= 6){
      starting_day -= 7
    }
    sorted_weekdays.push(weekdays[starting_day])
    starting_day += 1

    if(returnType == "day"){

    while(starting_date < 1){
        starting_date += daysInCurrentMonth
    }
    while(starting_date > daysInCurrentMonth){
      starting_date -= daysInCurrentMonth
    
    }

    sorted_dates.push(starting_date)
    starting_date += 1
}
  }

  if(returnType == "week"){
    return sorted_weekdays
  }
  else if(returnType == "day"){
    return sorted_dates
  }

}

function display_week_calendar(changedDays){

let sorted_weekdays = sort_weekdays("week", changedDays)

for(let i = 1; i < 8; i++){
  document.getElementById("wday" + String(i)).innerHTML = "<h2>" + sorted_weekdays[i - 1] + "</h2>"
}

let sorted_days = sort_weekdays("day", changedDays)

for(let i = 1; i < 8; i++){
  document.getElementById("day" + String(i)).innerHTML = "<h2>" + sorted_days[i - 1] + "</h2>"
}

let calendarTitle = document.getElementById("week-range")
calendarTitle.innerHTML = "<h2 class='title_date'>" + calendarMonth +
 "  " +
  sorted_days[0] +
   "    to     " +
    calendarEndMonth +
     "  " +
      sorted_days[6] +
       "</h2>";

}

let changed_days = 0

function maintain_week_calendar(){

    display_week_calendar(changed_days)

    const prevWeekButton = document.getElementById("prev-week")
    const nextWeekButton = document.getElementById("next-week")

prevWeekButton.addEventListener("click", () => {
        console.log("SCREE")
        changed_days -= 7
        daysInCalendarMonth = getDaysInMonth(changed_days)
        display_week_calendar(changed_days)
    })

nextWeekButton.addEventListener("click", () => {
         console.log("SCREE")
        changed_days += 7
        daysInCalendarMonth = getDaysInMonth(changed_days)
        display_week_calendar(changed_days)
    
    })

}



maintain_week_calendar()



function showScreen(screenId, buttonId) {
    const pageButtons = document.querySelectorAll(".page_button");

    pageButtons.forEach((button) => {
  try{
    button.classList.remove("active")
  }catch{

  }
});

    const pressedButton = document.getElementById(buttonId)

    pressedButton.classList.add("active")
    // Hide all screens
    const screens = document.querySelectorAll('.date');
    screens.forEach(screen => {
        screen.classList.remove('active');
        screen.classList.add('hidden');
    });

    // Show the chosen screen
    const targetScreen = document.getElementById(screenId);
    targetScreen.classList.remove('hidden');
    targetScreen.classList.add('active');
}

function showMenu(screenId){
  const menus = document.querySelectorAll('.menu');
  menus.forEach(menu => {
        menu.classList.remove('active');
        menu.classList.add('hidden');
    });

  //Show the target menu
  const targetMenu = document.getElementById(screenId)
  if (targetMenu) {
    targetMenu.classList.toggle('hidden');
  targetMenu.classList.toggle('active');
  
}
}

function toggleForm(formId, status){
  const targetForm = document.getElementById(formId)
  if(status){
    targetForm.showModal()
  }
  else{
    targetForm.close()
  }

  if(scroll_menu_on && !status){
    try{
        showMenu(lastScrollMenu)
        scroll_menu_on = false
    }catch(error){
        console.log(error)
    }
}

}

function addReminders(title, date, time, completed, id){
  reminders.push({
    title: title,
    date: date,
    time: time, 
    completed: completed,
    id: id
  })
}

function changeReminder(id, changeCategory, newContent){
  
  for(let i = 0; i < reminders.length; i++){
    if(reminders[i]["id"] == id){
      reminders[i][changeCategory] = newContent
    }
  }
}

function changeReminder2(id, changeContent){
  for(let i = 0; i < reminders.length; i++){
    if(reminders[i]["id"] === id){
      reminders[i]["title"] = changeContent["reminder_name"]
      reminders[i]["date"] = changeContent["reminder_date"]
      reminders[i]["time"] = changeContent["reminder_time"]
      console.log("CHANGED", id)
    }
  }
}

function deleteReminder(id){
  for(let i = 0; i < reminders.length; i++){
    if(reminders[i]["id"] == id){
      reminders.splice(i, 1)
      console.log("DELETED")
    }
  }
}

function find_reminder(id){
  for(let i = 0; i < reminders.length; i++){
    if(reminders[i]["id"] == id){
      return reminders[i]
    }
  }
}

//Activate add reminder form
const add_form = document.getElementById("add_reminder_form");
const add_submit_button = document.getElementById("add_submit_button");

add_form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);

    console.log(formData)

    const reminder = Object.fromEntries(formData.entries());

    console.log(reminder, "WFOWJFO");
    console.log(reminder.reminder_name)

    let new_id = create_id()

    addReminders(reminder.reminder_name, reminder.reminder_date, reminder.reminder_time, false, new_id)
    console.log(reminders)
    json_reminder()

    display_reminder()

    toggleForm('edit_reminder_menu', false)
  })



function json_reminder(){
  const reminder_converted = JSON.stringify(reminders, null, 2)
}

function add_form_output(formId){
  console.log("attempt", formId)
  const form = document.getElementById(formId);

    const formData = new FormData(form);

    console.log(formData)

    const reminder = Object.fromEntries(formData.entries());

    console.log(reminder, "WFOWJFO");
    console.log(reminder.reminder_name)

    let new_id = create_id()

    console.log(reminder.reminder_date, String(reminder.reminder_date))

    addReminders(reminder.reminder_name, reminder.reminder_date, reminder.reminder_time, false, new_id)
    console.log(reminders)
    json_reminder()

    display_reminder()

    toggleForm('edit_reminder_menu', false)

    saveReminders()

    manageDisplayTask()
  
}

function form_output(formId){
  const form = document.getElementById(formId);

    const formData = new FormData(form);

    const reminder = Object.fromEntries(formData.entries());

    json_reminder()

    display_reminder()

    toggleForm('edit_reminder_menu', false)

    saveReminders()
  
}

function saveReminders() {
    localStorage.setItem("reminders", JSON.stringify(reminders));
    console.log("SAVING_REMINDERS")
}



const display_container = document.getElementById("reminder_display");
const reminderOptionsMenu = document.getElementById("reminder_options_menu");

let selectedReminderId = null;
let editReminderId = null;

function display_reminder(){

  display_container.innerHTML = "";

    reminders.forEach(reminder => {

        // Main row
        let row = document.createElement("div");
        row.classList.add("reminder-item");

        // Time
        let time = document.createElement("span");
        time.classList.add("reminder-time");
        time.textContent = reminder.time;

        // Card
        let card = document.createElement("div");
        card.classList.add("reminder-card");

        // Title
        let heading = document.createElement("h3");
        heading.textContent = reminder.title;
        heading.style.fontFamily ='"Newsreader", serif';

        // Description
        let description = document.createElement("p");
        description.textContent = reminder.description;

        // Three-dot menu
        let options = document.createElement("div");
        options.classList.add("reminder-options");

        let optionsButton = document.createElement("button");
        optionsButton.type = "button";
        optionsButton.textContent = "⋯";
        optionsButton.classList.add("reminder_options_button")
        optionsButton.class = "reminders_button"
        optionsButton.id = reminder.id
        editReminderId = reminder.id
        optionsButton.style.fontSize = "200%"
        optionsButton.style.border = "2px solid rgba(240, 234, 234)"



        optionsButton.addEventListener("click", (event) => {


  const option_pressed = event.target.closest(".reminder_options_button")
  const edit_reminder_button = document.getElementById("edit_reminder_button")
  

  if(!option_pressed){
    openReminderMenu(optionsButton.id, optionsButton)
    return
  }

  showMenu('reminder_options_menu')

  const rect = optionsButton.getBoundingClientRect();
const parentRect = reminderOptionsMenu.offsetParent.getBoundingClientRect();

reminderOptionsMenu.style.position = "absolute";

reminderOptionsMenu.style.top =
    `${rect.bottom - parentRect.top}px`;

reminderOptionsMenu.style.left =
    `${rect.right - parentRect.left - reminderOptionsMenu.offsetWidth}px`;

    edit_reminder_button.addEventListener("click", () => {
        openReminderMenu(optionsButton.id, optionsButton)
    })

    //Listener for deleteing reminders
    document.getElementById("delete_reminder_button")
    .addEventListener("click", () => {

        let reminder = reminders.find(
            r => r.id === selectedReminderId
        );

        display_reminder();

        reminderOptionsMenu.classList.remove("active");

        deleteReminder(optionsButton.id)

        display_reminder()

        saveReminders()
    });

});





        // Store hidden data
        let hiddenText = document.createElement('span');
        hiddenText.id = reminder.id


        let space = document.createElement("br");

        heading.style.top = "10px";

        options.appendChild(optionsButton);

        // Assemble card
        card.appendChild(heading);
        card.appendChild(description);
        card.appendChild(options);
        card.appendChild(space)

        card.style.display = "grid";
        card.style.alignItems = "center"

        // Assemble row
        row.appendChild(time);
        row.appendChild(card);

        row.style.border = "2px solid rgba(240, 234, 234)"
        row.style.borderRadius = "5px"
        row.style.transform = "translate(0px, -25px)"


        // Display
        display_container.appendChild(row);
        display_container.appendChild(hiddenText)


    });
}

let previousId
let edit_menu_on = false
let controller;

function openReminderMenu(id, button) {

    if (controller) {
    controller.abort();
  }
  
  controller = new AbortController();


    selectedReminderId = id;

    if(selectedReminderId == previousId && edit_menu_on == true){
      edit_menu_on = false
      reminderOptionsMenu.classList.remove("active");
      return
    }

    console.log(id)

    previousId = selectedReminderId
    edit_menu_on = true

    // Display the menu
    reminderOptionsMenu.classList.add("active");

    const rect = button.getBoundingClientRect();
const parentRect = reminderOptionsMenu.offsetParent.getBoundingClientRect();

reminderOptionsMenu.style.position = "absolute";

reminderOptionsMenu.style.top =
    `${rect.bottom - parentRect.top}px`;

reminderOptionsMenu.style.left =
    `${rect.right - parentRect.left - reminderOptionsMenu.offsetWidth}px`;

    const edit_reminder_button = document.getElementById("edit_reminder_button")
    //Listener for editing reminders

        let reminder = reminders.find(
            r => r.id === selectedReminderId
        );

        // Open your existing edit form
        reminderOptionsMenu.classList.remove("active");
        toggleForm('edit_reminder_menu', true)

        const edit_reminder_form = document.getElementById("edit_reminder_form")
        const submit_button = document.getElementById("edit_submit_button")
        
        let edit_name = edit_reminder_form.querySelector("input[name = reminder_name]")
        let edit_date = edit_reminder_form.querySelector("input[name = reminder_date]")
        let edit_time = edit_reminder_form.querySelector("input[name = reminder_time]")
        
        edit_name.value = reminder.title
        edit_date.value = reminder.date
        edit_time.value = reminder.time


    const edit_submit_button = document.getElementById("edit_submit_button")
    edit_submit_button.addEventListener("click", () => {

      const formData = new FormData(edit_reminder_form);

        const changed_reminder = Object.fromEntries(formData.entries());


      changeReminder2(reminder.id, changed_reminder)


      toggleForm('edit_reminder_menu', false)

    json_reminder()

    display_reminder()

    saveReminders()

    if(scroll_menu_on){
        try{
        showMenu(lastScrollMenu)
        }catch(error){
            console.log(error)
        }
    }



    }, { signal: controller.signal });

}

display_reminder()



const calendarMenu = document.querySelectorAll("[id='calendar-menu']");

const calendarDays = document.querySelectorAll("[id='calendar-days']");
const calendarMonthYear = document.querySelectorAll("[id='calendar-month-year']");

const prevMonth = document.querySelectorAll("[id='prev-month']");
const nextMonth = document.querySelectorAll("[id='next-month']");

const dateInput = document.getElementById("reminder_date");
const editDateInput = document.getElementById("edit_reminder_date");
let lastInput = document.getElementById("reminder_date");

let selectedDate = null;

let displayedDate = today

displayedDate.setDate(1);
displayedDate.setMonth(displayedDate.getMonth());

let dateMenuNum = 0


function generateCalendar(menuId) {
    selectedDate = lastInput.value

    let dateParts = selectedDate.split("-").map(Number);

    calendarDays[menuId].innerHTML = "";

    let year = displayedDate.getFullYear();
    let month = displayedDate.getMonth();

    console.log("TESTING", Number(dateParts[0]) === year, dateParts[1], month)

     calendarMonthYear[menuId].textContent =
        displayedDate.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric"
        });
        

    // First weekday of the month
    let firstDay = new Date(year, month, 1).getDay();

    // Number of days in this month
    let daysInMonth = new Date(year, month + 1, 0).getDate();

    // Convert Sunday-first to Monday-first
    let startingDay = (firstDay + 6) % 7;

    // Empty spaces before day 1
    for (let i = 0; i < startingDay; i++) {

        let emptyDay = document.createElement("span");

        calendarDays[menuId].appendChild(emptyDay);
    }

    // Generate actual dates
    for (let day = 1; day <= daysInMonth; day++) {

        let dayButton = document.createElement("button");

        dayButton.type = "button";
        dayButton.textContent = day;

        dayButton.classList.add("calendar-day");

        if (
    Number(dateParts[0]) === year &&
    Number(dateParts[1]) === month + 1 &&
    Number(dateParts[2]) === day
) {
    console.log(selectedDate)
    dayButton.classList.add("selected");
}

        dayButton.addEventListener("click", () => {
            selectCalendarDate(year, month, day, menuId);
            
        });

        calendarDays[menuId].appendChild(dayButton);
    }
}

function selectCalendarDate(year, month, day, menuId) {

    selectedDate = new Date(year, month, day);

    let formattedDate =
        `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    dateInput.value = formattedDate;

    editDateInput.value = formattedDate

    taskInput.value = formattedDate

    editTaskInput.value = formattedDate

    calendarMenu[menuId].classList.remove("active");
}


dateInput.addEventListener("click", () => {

    calendarMenu[0].classList.toggle("active");
    dateMenuNum = 0
    lastInput = dateInput
    generateCalendar(dateMenuNum);
});

editDateInput.addEventListener("click", () => {

    calendarMenu[1].classList.toggle("active");
    dateMenuNum = 1
    lastInput = editDateInput
    generateCalendar(dateMenuNum);

});

//Transition between months
prevMonth[dateMenuNum].addEventListener("click", () => {

    displayedDate.setMonth(displayedDate.getMonth() - 1);

    generateCalendar(dateMenuNum);

});

nextMonth[dateMenuNum].addEventListener("click", () => {

    displayedDate.setMonth(displayedDate.getMonth() + 1);

    generateCalendar(dateMenuNum);

});

prevMonth[1].addEventListener("click", () => {

    displayedDate.setMonth(displayedDate.getMonth() - 1);

    generateCalendar(dateMenuNum);

});

nextMonth[1].addEventListener("click", () => {

    displayedDate.setMonth(displayedDate.getMonth() + 1);

    generateCalendar(dateMenuNum);

});

generateCalendar(dateMenuNum);





const hourColumns = document.querySelectorAll("[id='hour-column']");
const minuteColumns = document.querySelectorAll("[id='minute-column']");
const periodColumns = document.querySelectorAll("[id='period-column']");

let hourColumn = hourColumns[0]
let minuteColumn = minuteColumns[0]
let periodColumn = periodColumns[0]

const timeInput = document.getElementById("reminder_time");
const editTimeInput = document.getElementById("edit_reminder_time");
const taskInput = document.getElementById("task_time");
const editTaskInput = document.getElementById("edit_task_time");

let activeTimeInput = null
let lastScrollMenu = null

const connectedColumns = new WeakSet();

let hourValues = Array.from(
    { length: 12 },
    (_, i) => String(i + 1).padStart(2, "0")
);

let minuteValues = Array.from(
    { length: 60 },
    (_, i) => String(i).padStart(2, "0")
);

let periodValues = ["AM", "PM"];

let ROW_HEIGHT = 40;

let selectedTime = {
    hour: 9,
    minute: 0,
    period: "AM"
};

let scroll_menu_on = false

timeInput.addEventListener("click", () => {
    initializeTimePicker(0);

    showMenu("time-picker");
    lastScrollMenu = "time-picker"

    requestAnimationFrame(() => {
        setNewTimeScroll(timeInput.value);
        scroll_menu_on = true
    });
});

editTimeInput.addEventListener("click", () => {
    initializeTimePicker(1);

    showMenu("edit-time-picker");
    lastScrollMenu = "edit-time-picker"

    requestAnimationFrame(() => {
        setNewTimeScroll(editTimeInput.value);
        scroll_menu_on = true
    });
});

taskInput.addEventListener("click", () => {
    initializeTimePicker(2);

    showMenu("add-task-picker");
    lastScrollMenu = "add-task-picker"

    requestAnimationFrame(() => {
        setNewTimeScroll(taskInput.value);
        scroll_menu_on = true
    });
});

editTaskInput.addEventListener("click", () => {
    initializeTimePicker(3);

    showMenu("edit-task-picker");
    lastScrollMenu = "edit-task-picker"

    requestAnimationFrame(() => {
        setNewTimeScroll(editTaskInput.value);
        scroll_menu_on = true
    });
});


function initializeTimePicker(picker) {
    hourColumn = hourColumns[picker];
    minuteColumn = minuteColumns[picker];
    periodColumn = periodColumns[picker];

    console.log(hourColumns)

    switch(picker){
        case 0:
            activeTimeInput = timeInput
            break;
        case 1:
            activeTimeInput = editTimeInput
            break;
        case 2:
            activeTimeInput = taskInput
            break;
        case 3:
            activeTimeInput = editTaskInput
            break;
        default:
            console.log(picker == 1, "HAHA")
    }
}


function createTimeOptions(column, values) {

    column.innerHTML = "";

    // Empty space above the first value
    let topSpacer = document.createElement("div");
    topSpacer.classList.add("time-spacer");
    column.appendChild(topSpacer);

    values.forEach(value => {

        let option = document.createElement("button");

        option.type = "button";
        option.classList.add("time-option");
        option.textContent = value;

        column.appendChild(option);

    });

    // Empty space below the last value
    let bottomSpacer = document.createElement("div");
    bottomSpacer.classList.add("time-spacer");
    column.appendChild(bottomSpacer);
}

function updateSelectedValue(column, property, values) {
   if (column.clientHeight === 0) return;

    const columnRect = column.getBoundingClientRect();
    const columnCenter = columnRect.top + columnRect.height / 2;

    const options = column.querySelectorAll(".time-option");

    let closestIndex = 0;
    let closestDistance = Infinity;

    options.forEach((option, index) => {

        const rect = option.getBoundingClientRect();
        const optionCenter = rect.top + rect.height / 2;

        const distance = Math.abs(columnCenter - optionCenter);

        if (distance < closestDistance) {
            closestDistance = distance;
            closestIndex = index;
        }

    });

    selectedTime[property] = values[closestIndex];

    options.forEach((option, index) => {
        option.classList.toggle("selected", index === closestIndex);
    });

    updateTimeInput();
}

function connectTimeColumn(column, property, values) {
    if (connectedColumns.has(column)) return;

    connectedColumns.add(column);

    let scrollTimer;

    column.addEventListener("scroll", () => {
        clearTimeout(scrollTimer);

        scrollTimer = setTimeout(() => {
            updateSelectedValue(column, property, values);
        }, 120);
    });
}

function updateTimeInput() {
    let hour = Number(selectedTime.hour);

    if (selectedTime.period === "PM" && hour !== 12) {
        hour += 12;
    }

    if (selectedTime.period === "AM" && hour === 12) {
        hour = 0;
    }

    activeTimeInput.value =
        `${String(hour).padStart(2, "0")}:${selectedTime.minute}`;
}

function centerOption(column, index) {
    const option = column.querySelectorAll(".time-option")[index];
    const c = column.getBoundingClientRect();
    const o = option.getBoundingClientRect();
    column.scrollTop += (o.top + o.height / 2) - (c.top + c.height / 2);
}

function setTimePicker(time) {
    // Use a default only if the input is actually empty.
    if (!time || !/^\d{2}:\d{2}$/.test(time)) {
        time = "09:00";
    }

    let [hour, minute] = time.split(":").map(Number);

    let period = hour >= 12 ? "PM" : "AM";
    hour = hour % 12 || 12;

    selectedTime = {
        hour: String(hour).padStart(2, "0"),
        minute: String(minute).padStart(2, "0"),
        period: period
    };

    centerOption(hourColumn, hour - 1);
centerOption(minuteColumn, minute);
centerOption(periodColumn, period === "PM" ? 1 : 0);

    // Update the highlighted options.
    [hourColumn, minuteColumn, periodColumn].forEach((column, index) => {
        const options = column.querySelectorAll(".time-option");
        const selectedIndex = [
            hour - 1,
            minute,
            period === "PM" ? 1 : 0
        ][index];

        options.forEach((option, i) => {
            option.classList.toggle("selected", i === selectedIndex);
        });
    });
}



function setNewTimeScroll(time) {
    createTimeOptions(hourColumn, hourValues);
    createTimeOptions(minuteColumn, minuteValues);
    createTimeOptions(periodColumn, periodValues);

    connectTimeColumn(hourColumn, "hour", hourValues);
    connectTimeColumn(minuteColumn, "minute", minuteValues);
    connectTimeColumn(periodColumn, "period", periodValues);

    console.log(time, "TIME")
    setTimePicker(time);
}