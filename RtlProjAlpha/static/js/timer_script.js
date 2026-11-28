let interval = null;
let timerInput = document.getElementById("timerInput");
let timeLeft = Number(timerInput.value) * 60; // Time left in seconds, default is 25 minutes
let isUp = false, isPaused = false;
const timer = document.getElementById("timerCountdown");
const wAlarmSound = document.getElementById("wAlarmSound");
const w3SecondWarningSound = document.getElementById("w3SecondWarningSound");
const wPauseSound = document.getElementById("wPauseSound");
const wRestSound = document.getElementById("wRestSound");
const wStopSound = document.getElementById("wStopSound");
const wStartMessages = ['Yep. Another beautiful day.', 'Aw. These wonderful days just never end.'];
const wStartSound1 = document.getElementById("wStartSound1");
const wStartSound2 = document.getElementById('wStartSound2');
const startButtonSound = document.getElementById("startButtonSound");
startButtonSound.volume = 0.3;
const wStartSounds = [wStartSound1, wStartSound2];
const startButton = document.getElementById("startButton");
const pauseButton = document.getElementById("pauseButton");
const stopButton = document.getElementById("stopButton");
function startTimer() {
    startButtonSound.play();
    isUp = false;
    timerInput = document.getElementById("timerInput");
    if (isPaused == true) {
        timeLeft = timeLeft;
        isPaused = false;
    } else {
        timeLeft = Number(timerInput.value) * 60;
    }
    setTimeout(() => {
        let randomInt = getRandomIntInclusive(0, wStartSounds.length-1);
        document.getElementById("wMessage").innerHTML = wStartMessages[randomInt];
        wStartSounds[randomInt].play();
    }, 1000);
    if (interval) return;
    interval = setInterval(() => {
        // Syntax: setInterval(function, duration)
        // setInterval() repeats a function for a duration
        if (timeLeft <= 0) {
            wAlarmSound.play();
            isUp = true;
            timeLeft = 0;
            clearInterval(interval);
            interval = null;
            alert("Bang!");
            setTimeout(() => {
                document.getElementById("wMessage").innerHTML = "Nice, I'll take a nice nap over here. You should take one too...with one eye open.";
                wRestSound.play();
            }, 3000);
        }
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft == 3) {
            w3SecondWarningSound.play();
        }
    }, 1000)

}
function pauseTimer() {
    startButtonSound.play();
    //alert("Pause button clicked!");
    clearInterval(interval);
    isPaused = true;
    interval = null;
    setTimeout(() => {
        document.getElementById("wMessage").innerHTML = "You wanna die that badly?";
        wPauseSound.play();
    }, 1000);
}
function stopTimer() {
    startButtonSound.play();
    //alert("Stop button clicked!");
    clearInterval(interval);
    interval = null;
    timeLeft = 0;
    isUp = false;
    updateTimerDisplay();
    setTimeout(() => {
        document.getElementById("wMessage").innerHTML = "What's up? You bored? I got some fun things we could do. But don't blame me if you end up—dead.";
        wStopSound.play();
    }, 1000);
}
function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timer.innerHTML = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    if (timeLeft < 0 || isUp == true) {
        timeLeft = 0;
        updateTimerDisplay();
    }
}
updateTimerDisplay();
//localStorage.setItem("username", "Wander");

/* Known bugs:
Pressing Start -> Pause -> Stop -> Start will cause the timer to go off and say time's up
*/