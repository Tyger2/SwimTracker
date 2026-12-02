import { WrappingNumber } from "./classes/WrappingNumber.js";
import { SwimSet } from "./classes/SwimSet.js";

const currentSet = JSON.parse(sessionStorage.getItem("currentSet")) || new SwimSet()

const previewLabel = document.getElementById("preview");
const repsInput = document.getElementById("reps");
const distInput = document.getElementById("dist");
const strokeInput = document.getElementById("stroke");
const kickInput = document.getElementById("kick");
const drillInput = document.getElementById("drill");
const swimInput = document.getElementById("swim");
const pullInput = document.getElementById("pull");
const easyInput = document.getElementById("easy");
const sprintInput = document.getElementById("sprint");
const brokenDistInput = document.getElementById("brokenDist")
const intMin = new WrappingNumber(document.getElementById("intMin"), 0, 100);
const intSec = new WrappingNumber(document.getElementById("intSec"), 0, 55, 5);

repsInput.value = currentSet.reps;
distInput.value = currentSet.distance;
strokeInput.value = currentSet.stroke;
kickInput.checked = currentSet.kick;
drillInput.checked = currentSet.drill;
swimInput.checked = currentSet.swim;
pullInput.checked = currentSet.pull;
easyInput.checked = currentSet.easy;
sprintInput.checked = currentSet.sprint;
brokenDistInput.value = currentSet.brokenDist;
intMin.input.value = currentSet.intMin;
intSec.input.value = currentSet.intSec;

const confirm = document.getElementById("confirmButton");
confirm.addEventListener("click", confirmSet);
const cancel = document.getElementById("cancelButton");
cancel.addEventListener("click", cancelSet);

function makeSet(){
    return new SwimSet(
        repsInput.value,
        distInput.value,
        strokeInput.value,
        intMin.input.value,
        intSec.input.value,
        kickInput.checked,
        drillInput.checked,
        swimInput.checked,
        pullInput.checked,
        easyInput.checked,
        sprintInput.checked,
        brokenDistInput.value || 0
    )
}

function confirmSet(){
    let currentWorkout = JSON.parse(sessionStorage.getItem("currentWorkout"))
    let currentSetIndex = JSON.parse(sessionStorage.getItem("currentSetIndex")) ?? -1

    if(currentSetIndex >= 0){currentWorkout.sets.splice(currentSetIndex, 1, makeSet())}
    else{currentWorkout.sets.push(makeSet())}
    
    sessionStorage.removeItem("currentSet")
    sessionStorage.removeItem("currentSetIndex")
    sessionStorage.setItem("currentWorkout", JSON.stringify(currentWorkout))
    window.location.href = "./edit-workout.html"
}

function cancelSet(){
    sessionStorage.removeItem("currentSet")
    sessionStorage.removeItem("currentSetIndex")
    window.location.href = "./edit-workout.html"
}

function updateLabel(){
    previewLabel.textContent=makeSet().textify();
}

for (const item of [repsInput, distInput, strokeInput, kickInput, drillInput, swimInput,
    pullInput, easyInput, sprintInput, brokenDistInput, intMin.input, intSec.input]){
        item.addEventListener("input", updateLabel);
    }

updateLabel()