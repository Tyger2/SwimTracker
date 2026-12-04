import { SwimSet } from "./classes/SwimSet.js";

const pageHeader = document.getElementById("pageHeader");
let currentSet = new SwimSet();
const savedSet=JSON.parse(sessionStorage.getItem("currentSet"))

if (savedSet){
    Object.assign(currentSet, savedSet);
    pageHeader.textContent = "Edit Set"
};

const previewLabel = document.getElementById("preview");
const repsInput = document.getElementById("reps");
const distInput = document.getElementById("dist");
const flyInput = document.getElementById("fly");
const backInput = document.getElementById("back");
const breastInput = document.getElementById("breast");
const freeInput = document.getElementById("free");
const medlyInput = document.getElementById("medly");
const choiceInput = document.getElementById("choice");
const kickInput = document.getElementById("kick");
const drillInput = document.getElementById("drill");
const swimInput = document.getElementById("swim");
const pullInput = document.getElementById("pull");
const easyInput = document.getElementById("easy");
const normalInput = document.getElementById("normal");
const sprintInput = document.getElementById("sprint");
const brokenDistInput = document.getElementById("brokenDist")
const intMinInput = document.getElementById("intMin");
const intSecInput = document.getElementById("intSec");
const otherInput = document.getElementById("other");

repsInput.value = currentSet.reps ?? 1;
distInput.value = currentSet.distance ?? 100;
flyInput.checked = currentSet.fly ?? false;
backInput.checked = currentSet.back ?? false;
breastInput.checked = currentSet.breast ?? false;
freeInput.checked = currentSet.free ?? false;
medlyInput.checked = currentSet.medly ?? false;
choiceInput.checked = currentSet.choice ?? false;
kickInput.checked = currentSet.kick ?? false;
drillInput.checked = currentSet.drill ?? false;
swimInput.checked = currentSet.swim ?? false;
pullInput.checked = currentSet.pull ?? false;
easyInput.checked = currentSet.easy ?? false;
normalInput.checked = currentSet.normal ?? false;
sprintInput.checked = currentSet.sprint ?? false;
brokenDistInput.value = currentSet.brokenDist ?? 0;
intMinInput.value = currentSet.intMin ?? 0;
intSecInput.value = currentSet.intSec ?? 0;
otherInput.value = currentSet.other ?? "";

const confirm = document.getElementById("confirmButton");
confirm.addEventListener("click", confirmSet);
const cancel = document.getElementById("cancelButton");
cancel.addEventListener("click", cancelSet);

function makeSet(){
    return new SwimSet(
        repsInput.value,
        distInput.value,
        intMinInput.value,
        intSecInput.value,
        flyInput.checked,
        backInput.checked,
        breastInput.checked,
        freeInput.checked,
        medlyInput.checked,
        choiceInput.checked,
        kickInput.checked,
        drillInput.checked,
        swimInput.checked,
        pullInput.checked,
        easyInput.checked,
        normalInput.checked,
        sprintInput.checked,
        brokenDistInput.value ?? 0,
        otherInput.value ?? ""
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

for (const item of [
    repsInput,
    distInput,
    intMinInput,
    intSecInput,
    flyInput,
    backInput,
    breastInput,
    freeInput,
    medlyInput,
    choiceInput,
    kickInput,
    drillInput,
    swimInput,
    pullInput,
    easyInput,
    normalInput,
    sprintInput,
    brokenDistInput,
    otherInput
]){
        item.addEventListener("input", updateLabel);
    }

updateLabel()