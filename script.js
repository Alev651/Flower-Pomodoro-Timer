let timer;
let minutes = 25;
let seconds = 0;
let isPaused = false;
let isRunning = false;
let enteredTime = null;
let onBreak = false;
let firstStart = true;
let frameCounter = 6; //keeps track of frame indicator for flower animation (must match flowerFrames)
var flowerFrames = 6; //keeps track of total flower frames
let initialTimeInSeconds = 0; //keeps track of intial timer time

function startTimer() {
    isRunning = true;
    isPaused = false;
    timer = setInterval(updateTimer, 1000);
    initialTimeInSeconds =  minutes * 60 + seconds;
}

function updateTimer() {
    const timerElement =
        document.getElementById('timer');
    timerElement.textContent = 
        formatTime(minutes, seconds);

    if (minutes === 0 && seconds === 0) {
        clearInterval(timer);
        var audio = new Audio("audioFiles/endTimerNotification.mp3");
        audio.play();
        isRunning = false;
        alert('Time is up! Take a break.');
    } else if (!isPaused) {
           let minutesAndSeconds = minutes * 60 + seconds;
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

function formatTime(minutes, seconds) {
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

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

//function to choose break time based on slide button selection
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

function chooseTime() {
    const selectedValue = document.querySelector('input[name="myRadio"]:checked')?.value;
    minutes = parseInt(selectedValue);
    seconds = 0;
    enteredTime = minutes;
}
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

  function pauseTask() {
    var audio = new Audio("audioFiles/popPause.mp3");
    audio.play();
    isRunning = false;
    isPaused = true;
    const icon = document.getElementById('play');
    icon.classList.replace('fa-pause', 'fa-play');
    clearInterval(timer);
  }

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

//adding task to the task history list
function addTask() {
    //grabbing time when task is started
    const currentTime = new Date();
    const formattedTime = currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    //grabbing task input value
    const taskInput = document.getElementById('taskInput').value;

    //grabbing the table body to add a new row
    const tableBody = document.getElementById('taskHistoryBody');
    const newRow = tableBody.insertRow();

    //adding task input to new row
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

function loadTable(){
    const saveData =  localStorage.getItem("savedTableData");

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

function clearTaskHistory() {
    const tableBody = document.getElementById('taskHistoryBody');
    while (tableBody.firstChild) {
        tableBody.removeChild(tableBody.firstChild);
    }

    localStorage.removeItem('savedTableData');
}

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