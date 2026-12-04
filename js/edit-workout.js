import { SwimSet } from "./classes/SwimSet.js";
import { Workout } from "./classes/Workout.js";

const setsContainer = document.getElementById("setsContainer");
const currentWorkout = JSON.parse(sessionStorage.getItem("currentWorkout")) ?? new Workout();
sessionStorage.setItem("currentWorkout", JSON.stringify(currentWorkout))

const dateInput = document.getElementById("dateInput");
const durHInput = document.getElementById("durH");
const durMInput = document.getElementById("durM");

dateInput.value = currentWorkout.date
durHInput.value = currentWorkout.durH || null
durMInput.value = currentWorkout.durM || null

for (var inputElem of [
    dateInput,
    durHInput,
    durMInput
]){
    inputElem.addEventListener("input", updateWorkout)
}

const confirmButton = document.getElementById("confirmButton");
const addButton = document.getElementById("addButton");
const cancelButton = document.getElementById("cancelButton");

confirmButton.addEventListener("click", confirmWorkout);
addButton.addEventListener("click", addSet);
cancelButton.addEventListener("click", cancelWorkout);

function updateWorkout(){
    currentWorkout.date = dateInput.value;
    currentWorkout.durH = durHInput.value;
    currentWorkout.durM = durMInput.value;

    sessionStorage.setItem("currentWorkout", JSON.stringify(currentWorkout));
};

function displayWorkout (){
    for (const [index, savedSet] of currentWorkout.sets.entries()){
        const swimSet =  Object.assign(new SwimSet(), savedSet);

        const row = document.createElement("div");
        row.setAttribute("style", "display: flex; flex-direction: row; justify-content: space-between")

        const col1 = document.createElement("div");
        col1.setAttribute("style", "flex-grow: 1; display: flex; align-items: center; min-width: 0")
        const col2 = document.createElement("div");
        col2.setAttribute("style", "flex-shrink: 0; display: flex; align-items: center");
        const label = document.createElement("label");
        const upButton = document.createElement("button");
        const editButton = document.createElement("button");
        const delButton = document.createElement("button");

        upButton.type = "button";
        upButton.textContent = "\u25B2";
        upButton.classList.add("iconButton");
        upButton.setAttribute("aria-label", "Move set up");
        upButton.disabled = index === 0;
        upButton.addEventListener("click", () => moveSetUp(index));

        editButton.type = "button";
        editButton.textContent = "\u270F\uFE0F";
        editButton.classList.add("iconButton");
        editButton.setAttribute("aria-label", "Edit set");
        editButton.addEventListener("click", () => editSet(index));

        delButton.type = "button";
        delButton.textContent = "\u{1F5D1}\uFE0F";
        delButton.classList.add("iconButton");
        delButton.setAttribute("aria-label", "Delete set");
        delButton.addEventListener("click", () => deleteSet(index));

        label.textContent = swimSet.textify();
        label.classList.add("setLabel");
        col1.style.paddingRight = "10px";
        col2.style.textAlign = "right";

        col1.appendChild(label);
        col2.appendChild(upButton);
        col2.appendChild(editButton);
        col2.appendChild(delButton);

        row.appendChild(col1);
        row.appendChild(col2);

        setsContainer.appendChild(row)
    };
};

function confirmWorkout(){
    const workoutHistory = JSON.parse(localStorage.getItem("workoutHistory")) || [];
    const currentWorkoutId = JSON.parse(sessionStorage.getItem("currentWorkoutId"));
    console.log(currentWorkoutId);

    if (currentWorkoutId) {
        const workout = workoutHistory.find(workout => workout.id === currentWorkoutId);
        if(!workout) return;
        const index = workoutHistory.indexOf(workout);
        workoutHistory.splice(index, 1, currentWorkout)
    }
    else{
        workoutHistory.push(currentWorkout)
    };
        

    sessionStorage.removeItem("currentWorkout");
    sessionStorage.removeItem("currentWorkoutId");
    localStorage.setItem("workoutHistory", JSON.stringify(workoutHistory));
    window.location.href = "../index.html";
};

function cancelWorkout(){
    sessionStorage.removeItem("currentWorkout");
    sessionStorage.removeItem("currentWorkoutId");
    window.location.href = "../index.html";
};

function moveSetUp(index) {
    const sets = currentWorkout.sets;
    if (index <= 0 || index >= sets.length) return;

    [sets[index - 1], sets[index]] = [sets[index], sets[index - 1]];
    updateWorkout();
    window.location.reload();
};

function deleteSet(index){
    if(confirm("Delete Set?")){
        currentWorkout.sets.splice(index, 1);
        updateWorkout();
        window.location.reload();
    };
};

function addSet(){
    sessionStorage.removeItem("currentSet");
    sessionStorage.removeItem("currentSetIndex");
    window.location.href = "./edit-swim-set.html";
};

function editSet(index){
    const currentSet = currentWorkout.sets[index];
    sessionStorage.setItem("currentSet", JSON.stringify(currentSet));
    sessionStorage.setItem("currentSetIndex", JSON.stringify(index));
    window.location.href = "./edit-swim-set.html";
};

if (currentWorkout.sets.length > 0){
    confirmButton.removeAttribute("disabled");
};

displayWorkout();

const scrollBox = document.getElementById("scrollBox");
scrollBox.scrollTop = scrollBox.scrollHeight - scrollBox.clientHeight;
scrollBox.addEventListener("scroll", () => {
    scrollBox.classList.toggle("fadeTop", scrollBox.scrollTop > 0);
    scrollBox.classList.toggle("fadeBottom", (scrollBox.scrollTop + scrollBox.clientHeight) < scrollBox.scrollHeight);
});