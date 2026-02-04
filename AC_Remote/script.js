let isOn = false;
let currentTemp = 25;
let screen = document.getElementById("main-screen");
let powerbtn = document.getElementById("power-btn");
let tempDisplay = document.getElementById("temp");
let Temperature = document.getElementById("temp");
let isCooling = true; // Mode button
let isFan = true; // Fan Button
let isAuto = true; // AUto Button
let fanDisplay = document.getElementById("fan-mode");
let AutoDisplay = document.getElementById("Auto-mode");
let isLighton = false;

function togglePower() {
  if (isOn == false) {
    isOn = true;
    powerbtn.style.background = "green";
    powerbtn.style.color = "white";
    powerbtn.style.border = "green";
    screen.style.background = "#98fb98";
    tempDisplay.style.visibility = "visible";
    console.log("AC is On - Screen Glowing");
  } else {
    isOn = false;
    powerbtn.style.background = "";
    powerbtn.style.color = "black";
    screen.style.backgroundColor = "#d1cdc0";
    tempDisplay.style.visibility = "hidden";

    console.log("AC is Off - Screen Dimmed");
  }
}

function increaseTemp() {
  if (isOn && currentTemp < 30) {
    currentTemp++;
    Temperature.innerHTML = currentTemp + '<small class = "fs-4">°C</small>';
    console.log("Temperature increased to: " + currentTemp);
  }
}

function decreaseTemp() {
  if (isOn && currentTemp > 16) {
    currentTemp--;
    Temperature.innerHTML = currentTemp + '<small class = "fs-4">°C</small>';
    console.log("Temperature decreased to: " + currentTemp);
  }
}

function changeMode() {
  if (!isOn) return;
  let icon = document.getElementById("mode-icon");
  if (isCooling) {
    isCooling = false;
    icon.classList.replace("bi-snow", "bi-sun");
    console.log("Converted to Sun Mode");
  } else {
    isCooling = true;
    icon.classList.replace("bi-sun", "bi-snow");
    console.log("Converted to Snow Mode");
  }
}

function fanMode() {
  if (!isOn) {
    return;
  }
  if (isFan) {
    isFan = false;
    fanDisplay.style.visibility = "visible";
    console.log("Fan Mode is On");
  } else {
    isFan = true;
    fanDisplay.style.visibility = "hidden";
    console.log("Fan Mode is Off");
  }
}

function AutoMode() {
  if (!isOn) {
    return;
  }
  if (isAuto) {
    isAuto = false;
    AutoDisplay.style.visibility = "visible";
    console.log("Auto Mode is on");
  } else {
    isAuto = true;
    AutoDisplay.style.visibility = "hidden";
    console.log("Auto Mode is off");
  }
}

function toggleLight() {
  if (!isOn) return;
  if (!isLighton) {
    screen.style.backgroundColor = "#222";
    screen.style.color = "#0f0";
    isLighton = true;
    console.log("Light Mode is on");
  } else {
    screen.style.backgroundColor = "#98fb98";
    screen.style.color = "#333";
    isLighton = false;
    console.log("Light Mode is Off");
  }
}

function activeTurbo() {
  if (!isOn) {
    return;
  }
  currentTemp = 16;
  Temperature.innerHTML = currentTemp + '<small class = "fs-4">°C</small>';
  console.log("Turbo Mode activated");
}

function updateClock() {
  let now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();

  if (minutes < 10) minutes = "0" + minutes;
  if (hours < 10) hours = "0" + hours;

  document.getElementById("clock-display").innerHTML = hours + " : " + minutes;
    setInterval(updateClock, 1000); // 1000ms = 1s
  console.log("Time now is " + hours + " : " + minutes);
}

function sleepTimer() {
  if (!isOn) {
    return;
  }
  console.log("AC will shut down after 1 second ");
  setTimeout(function () {
    if (isOn) {
      togglePower();
      console.log("Sleep Timer: Powering down.");
    }
  }, 1000);
}
