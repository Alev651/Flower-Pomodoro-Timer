let timer;
let minutes = 25;
let seconds = 0;
let isPaused = false;
let isRunning = false;
let enteredTime = null;
let onBreak = false;
let firstStart = true;
let frameCounter = 6;
var flowerFrames = 6;
let initialTimeInSeconds = 0;

/**
 * Main method of running timer for the first time
 */
function startTimer() {
    isRunning = true;
    isPaused = false;
    timer = setInterval(updateTimer, 1000);
    initialTimeInSeconds =  minutes * 60 + seconds;
}

/**
 * Function that handles timer logic.
 * Also handles flower animation logic. 
 */
function updateTimer() {
    const timerElement =
        document.getElementById('timer');
    timerElement.textContent = 
        formatTime(minutes, seconds);

        //end of timer function
    if (minutes === 0 && seconds === 0) {
        clearInterval(timer);
        var audio = new Audio("audioFiles/endTimerNotification.mp3");
        audio.play();
        isRunning = false;
        alert('Time is up! Take a break.');
    } else if (!isPaused) {
           let minutesAndSeconds = minutes * 60 + seconds;

        //Calculates when the frames for the flower animation to change
        if (minutesAndSeconds ===  Math.round(initialTimeInSeconds * (frameCounter / flowerFrames )) ){
            frameCounter--; 
            console.log(minutesAndSeconds);
            flowerAnimation();
        }
        if (seconds > 0) {
            seconds--;
        } else {
            seconds = 59;
            minutes--;
        }
        
    }
}

/**
 * Function for formatting timer in 00:00 format
 */
function formatTime(minutes, seconds) {
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/**
 * Resets all variables back and clears timer interval.
 */
function resetTimer() {

        var audio = new Audio("audioFiles/reset.mp3");
        audio.play();

    clearInterval(timer);
    minutes = enteredTime || 25;
    seconds = 0;
    isPaused = false;
    isRunning = false;
    firstStart = true;
    onBreak = false;
    frameCounter = flowerFrames;

    flowerAnimation(); //has if statement to reset animation to dirt

    const timerElement =
        document.getElementById('timer');
    timerElement.textContent =
        formatTime(minutes, seconds);
    
    // Reset the play/pause icon to play    
    const icon = document.getElementById('play');
    icon.classList.replace('fa-pause', 'fa-play');

}

/**
 * Handles setting a 'break' time of 5 or 15 minutes from 'break' button.
 */
function breakTimer() {
    clearInterval(timer);
    onBreak = true;
    if (document.getElementById('breakToggle').checked) {
        minutes = 15;
    } else {
        minutes = 5;
    }
    seconds = 0;
    isPaused = false;
    const timerElement =
        document.getElementById('timer');
    timerElement.textContent =
        formatTime(minutes, seconds);
    var audio = new Audio("audioFiles/breakTime.mp3");

    audio.play();
    startTimer();
}

/**
 * function to choose break time based on slide button selection.
 */ 
function toggleBreakTimer() {
    const breakToggle = document.getElementById('breakToggle');
    if (breakToggle.checked) {
        const icon = document.getElementById('break');
        icon.classList.replace('fa-mug-hot', 'fa-bed');
    } else {
        const icon = document.getElementById('break');
        icon.classList.replace('fa-bed', 'fa-mug-hot');
    }
}

/**
 * Radio button of minutes sets the timer time
 */
function chooseTime() {
    const selectedValue = document.querySelector('input[name="myRadio"]:checked')?.value;
    minutes = parseInt(selectedValue);
    seconds = 0;
    enteredTime = minutes;
}

/**
 * Used for continuing an already started timer.
 */
function startTask() {
    isRunning = true;
    isPaused = false;
    const icon = document.getElementById('play');
    icon.classList.replace('fa-play', 'fa-pause');
    clearInterval(timer);
    timer = setInterval(updateTimer, 1000);
    initialTimeInSeconds =  minutes * 60 + seconds;

    var audio = new Audio("audioFiles/popStart.mp3");
    audio.play();
  }

/**
 * Pauses timer and changes icons back to 'play'
 */
function pauseTask() {
    var audio = new Audio("audioFiles/popPause.mp3");
    audio.play();
    isRunning = false;
    isPaused = true;
    const icon = document.getElementById('play');
    icon.classList.replace('fa-pause', 'fa-play');
    clearInterval(timer);
  }

/**
 * Main function for handling starting and stopping
 *  the timer without resetting it.
 */  
function startButton() {
    if (isRunning) {
        pauseTask();
    } else {
        if (firstStart === true) {
            chooseTime();
            addTask();
            firstStart = false;
            startTimer();
        }
        if (firstStart === false) {
            startTask();
        }
    }
};

/**
 * Adding task to the task history list. Also takes timestamp of task being started.
 * Adds row to localStorage at the end for automatic saving.
 */ 
function addTask() {
    const currentTime = new Date();
    const formattedTime = currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const taskInput = document.getElementById('taskInput').value;


    const tableBody = document.getElementById('taskHistoryBody');
    const newRow = tableBody.insertRow();

    const taskCell = newRow.insertCell(0);
    taskCell.textContent = formattedTime;

    const secondCell = newRow.insertCell(1);

    //if task input is empty, add "Untitled Task" to the task history
        if (taskInput.trim() === '') {
        secondCell.textContent += ' - Untitled Task';
    } else{
    secondCell.textContent = taskInput;
}

    //clearing task input field
    document.getElementById('taskInput').value = '';
    //saving table
    saveTable()
}

/**
 * Handles saving Table to local storage
 */
function saveTable(){
    const rows = document.querySelectorAll("#taskHistoryTable tbody tr");
    const tableData = [];

     rows.forEach(row => {
      const cells = row.querySelectorAll("td");
      tableData.push({
        time: cells[0].innerText,
        task: cells[1].innerText
      });
    });

    localStorage.setItem("savedTableData", JSON.stringify(tableData));
}

/**
 * Handles loading the table back onto website from localStorage
 * 
 */
function loadTable(){
    const saveData =  localStorage.getItem("savedTableData");

    //returns nothing if no data
    if(!saveData){
        return
    }

    const tableData = JSON.parse(saveData);
    const tbody = document.querySelector("#taskHistoryTable tbody");
    tbody.innerHTML = ""; // Clear existing rows

    tableData.forEach(item => {
      const row = `<tr><td>${item.time}</td><td>${item.task}</td></tr>`;
      tbody.innerHTML += row;
    });

}

/**
 * Works with 'Clear Tasks' button to erase task list from view and localStorage
 */
function clearTaskHistory() {
    const tableBody = document.getElementById('taskHistoryBody');
    while (tableBody.firstChild) {
        tableBody.removeChild(tableBody.firstChild);
    }

    localStorage.removeItem('savedTableData');
}

/**
 * If and else statements to check which flower frame to use appropiately
 */
function flowerAnimation(){
    if(firstStart){
        let img = document.getElementById("flower");
        img.style.backgroundImage = `url(flowerImages/startingFrame.png)`;
    } 

    else if(!onBreak){
    var flowerImages = ["flowerImages/flower1.png","flowerImages/flower2.png","flowerImages/flower3.png","flowerImages/flower4.png", "flowerImages/flower5.png", "flowerImages/flower6.png"];
    let img = document.getElementById("flower");
    console.log("flower: ", flowerFrames-frameCounter-1);
    
    img.style.backgroundImage = `url(${flowerImages[flowerFrames-frameCounter-1]})`;
    }
    if(onBreak){
        let img = document.getElementById("flower");
        img.style.backgroundImage = `url(flowerImages/goneFishin.png)`;
    }
}

//loads data when opening site
 window.addEventListener("DOMContentLoaded", loadTable);
 window.addEventListener("pageshow", loadTable);