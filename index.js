let acStatus = false;
let fanSpeed = 0;
let acTemp = 16;

let color = document.querySelector(".screen");
let openandclose = document.querySelector(".openandclose");
let tempdegree = document.querySelector(".tempdegree");
let fanspeeddegree = document.querySelector(".fanspeeddegree");
let Status = () => {
    if (acStatus == false) {
        color.style.backgroundColor = "#68d16bc0";
        openandclose.innerText = "ON";
        acStatus = true;
        tempdegree.innerText = acTemp + " °";
        fanspeeddegree.innerText = fanSpeed + " ֍";
        console.log("Status : On");
    } else {
        color.style.backgroundColor = "rgba(0, 0, 0, 0.89)";
        openandclose.innerText = "OFF";
        tempdegree.innerText = "........";
        fanspeeddegree.innerText = "........";
        acStatus = false;
        console.log("Status : Off");
    }
};

let speed = () => {
    if (fanSpeed < 3 && acStatus == true) {
        fanSpeed++;
        fanspeeddegree.innerText = fanSpeed + " ֍";
    } else if (fanSpeed == 3 && acStatus == true) {
        fanSpeed = 1;
        fanspeeddegree.innerText = fanSpeed + " ֍";
    }
    console.log("Fan is Speed : " + fanSpeed);
};

let tempUp = () => {
    if (acTemp < 29 && acStatus == true) {
        acTemp++;
        tempdegree.innerText = acTemp + " °";
    }
    console.log("temp is : " + acTemp);
};

let tempDown = () => {
    if (acTemp > 16 && acStatus == true) {
        acTemp--;
        tempdegree.innerText = acTemp + " °";
    }
    console.log("temp is : " + acTemp);
};