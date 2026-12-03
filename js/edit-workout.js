import { SwimSet } from "./classes/SwimSet.js";
import { Workout } from "./classes/Workout.js";

const tbody = document.getElementById("setsContainer")
const currentWorkout = JSON.parse(sessionStorage.getItem("currentWorkout")) ?? new Workout()
sessionStorage.setItem("currentWorkout", JSON.stringify(currentWorkout));

const dateInput = document.getElementById("dateInput")
dateInput.setAttribute("value", currentWorkout.date)
dateInput.addEventListener("input", () => {
    currentWorkout.date = dateInput.value;
    sessionStorage.setItem("currentWorkout", JSON.stringify(currentWorkout))
})

const confirmButton = document.getElementById("confirmButton")
confirmButton.addEventListener("click", confirmWorkout)
const addButton = document.getElementById("addButton")
addButton.addEventListener("click", addSet)
const cancelButton = document.getElementById("cancelButton")
cancelButton.addEventListener("click", cancelWorkout)

for (const [index, savedSet] of currentWorkout.sets.entries()){
    const swimSet = Object.assign(new SwimSet(), savedSet);
    const row = tbody.insertRow();
    const col1 = document.createElement("td");
    const col2 = document.createElement("td");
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
    editButton.classList.add("iconButton")
    editButton.setAttribute("aria-label", "Edit set");
    editButton.addEventListener("click", () => editSet(index))

    delButton.type = "button";
    delButton.textContent = "\u{1F5D1}\uFE0F";
    delButton.classList.add("iconButton")
    delButton.setAttribute("aria-label", "Delete set");
    delButton.addEventListener("click", () => deleteSet(index))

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
}

function confirmWorkout(){
    const workoutHistory = JSON.parse(localStorage.getItem("workoutHistory")) || []
    const currentWorkoutId = JSON.parse(sessionStorage.getItem("currentWorkoutId"))
    console.log(currentWorkoutId)

    if (currentWorkoutId) {
        const workout = workoutHistory.find(workout => workout.id === currentWorkoutId);
        if(!workout) return;
        const index = workoutHistory.indexOf(workout);
        workoutHistory.splice(index, 1, currentWorkout)}
    else{workoutHistory.push(currentWorkout)}

    sessionStorage.removeItem("currentWorkout")
    sessionStorage.removeItem("currentWorkoutId")
    localStorage.setItem("workoutHistory", JSON.stringify(workoutHistory))
    window.location.href = "../index.html"
}

function cancelWorkout(){
    sessionStorage.removeItem("currentWorkout")
    sessionStorage.removeItem("currentWorkoutId")
    window.location.href = "../index.html"
}

function moveSetUp(index) {
    const sets = currentWorkout.sets;
    if (index <= 0 || index >= sets.length) return;

    [sets[index - 1], sets[index]] = [sets[index], sets[index - 1]];
    sessionStorage.setItem("currentWorkout", JSON.stringify(currentWorkout));
    window.location.reload();
}

function deleteSet(index){
    if(confirm("Delete Set?")){
        currentWorkout.sets.splice(index, 1);
        sessionStorage.setItem("currentWorkout", JSON.stringify(currentWorkout));
        window.location.reload();
    }
}

function addSet(){
    sessionStorage.removeItem("currentSet")
    sessionStorage.removeItem("currentSetIndex")
    window.location.href = "./edit-swim-set.html"
}

function editSet(index){
    const currentSet = currentWorkout.sets[index]
    sessionStorage.setItem("currentSet", JSON.stringify(currentSet))
    sessionStorage.setItem("currentSetIndex", JSON.stringify(index))
    window.location.href = "./edit-swim-set.html"
}

if (currentWorkout.sets.length > 0){
    confirmButton.removeAttribute("disabled")
}

const scrollBox = document.getElementById("scrollBox")
scrollBox.scrollTop = scrollBox.scrollHeight - scrollBox.clientHeight
scrollBox.addEventListener("scroll", () => {
    scrollBox.classList.toggle("fadeTop", scrollBox.scrollTop > 0)
    scrollBox.classList.toggle("fadeBottom", (scrollBox.scrollTop + scrollBox.clientHeight) < scrollBox.scrollHeight)
});