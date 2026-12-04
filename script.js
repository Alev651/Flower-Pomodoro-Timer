let timer;
let minutes = 25;
let seconds = 0;
let isPaused = false;
let isRunning = false;
let enteredTime = null;
let firstStart = true;

function startTimer() {
    isRunning = true;
    isPaused = false;
    timer = setInterval(updateTimer, 1000);
}

function updateTimer() {
    const timerElement =
        document.getElementById('timer');
    timerElement.textContent = 
        formatTime(minutes, seconds);

    if (minutes === 0 && seconds === 0) {
        clearInterval(timer);
        alert('Time is up! Take a break.');
    } else if (!isPaused) {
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

// function togglePauseResume() {
//     const pauseResumeButton =
//         document.querySelector('.control-buttons button');

//     //adding toggle functionality for start button
//     const startButton = document.getElementById("startBtn");   
//     isPaused = !isPaused;

//     if (isPaused) {
//         clearInterval(timer);
//         pauseResumeButton.textContent = 'Resume';
//         startButton.textContent = 'Paused';
//     } else {
//         startTimer();
//         pauseResumeButton.textContent = 'Pause';
//         startButton.textContent = 'Start';
//     }
// }

function resetTimer() {
    clearInterval(timer);
    minutes = enteredTime || 25;
    seconds = 0;
    isPaused = false;
    isRunning = false;
    firstStart = true;

    const timerElement =
        document.getElementById('timer');
    timerElement.textContent =
        formatTime(minutes, seconds);

    const firstStartButton = document.getElementById("startBtn");
    firstStartButton.textContent = 'Start';
}

function breakTimer() {
    clearInterval(timer);
    minutes = 5;
    seconds = 0;
    isPaused = false;
    const timerElement =
        document.getElementById('timer');
    timerElement.textContent =
        formatTime(minutes, seconds);
    startTimer();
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
    document.getElementById("startBtn").textContent = "Pause";
    clearInterval(timer);
    timer = setInterval(updateTimer, 1000);
  }

  function pauseTask() {
    isRunning = false;
    isPaused = true;
    document.getElementById("startBtn").textContent = "Resume";
    clearInterval(timer);
  }

// function startButton() {
//     chooseTime();
//     addTask();
//     startTimer();
//     const startButton = document.getElementById("startBtn");
//     startButton.textContent = 'Pause';
//     isRunning = true;
// }

startBtn.addEventListener('click', function() {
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
});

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
}

function clearTaskHistory() {
    const tableBody = document.getElementById('taskHistoryBody');
    while (tableBody.firstChild) {
        tableBody.removeChild(tableBody.firstChild);
    }
}