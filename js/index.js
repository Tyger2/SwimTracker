import { Workout } from "./classes/Workout.js";
import { SwimSet } from "./classes/SwimSet.js";

const addWorkoutButton = document.getElementById("addWorkout")
const workoutsContainer = document.getElementById("workoutsContainer")

addWorkoutButton.addEventListener("click", () =>{
    sessionStorage.setItem("currentWorkout", JSON.stringify(new Workout()));

})

const workoutHistory = JSON.parse(localStorage.getItem("workoutHistory")) || []
workoutHistory.sort((a, b) => a.date.localeCompare(b.date))

for (const [index, workout] of workoutHistory.entries()){
    const row = document.createElement("tr")
    row.classList.add("swimSetRow")
    const col1 = document.createElement("td")
    const col2 = document.createElement("td")
    const col3 = document.createElement("td")
    const dateLabel = document.createElement("label")
    dateLabel.classList.add("dateLabel")
    dateLabel.textContent = `${workout.date.slice(0, 5)}\n${workout.date.slice(5)}`;

    for (const savedSet of workout.sets){
        const swimSet = Object.assign(new SwimSet(), savedSet);
        const setLabel = document.createElement("label")
        setLabel.classList.add("setLabel")
        setLabel.textContent = swimSet.textify()
        col2.appendChild(setLabel)
    }

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "\u270F\uFE0F";
    editButton.classList.add("iconButton")
    editButton.setAttribute("aria-label", "Edit set");
    editButton.style.height = "25px"
    editButton.style.width = "35px"
    editButton.addEventListener("click", () => editWorkout(index))

    const delButton = document.createElement("button");
    delButton.type = "button";
    delButton.textContent = "\u{1F5D1}\uFE0F";
    delButton.classList.add("iconButton")
    delButton.setAttribute("aria-label", "Delete set");
    delButton.style.height = "25px"
    delButton.style.width = "35px"
    delButton.addEventListener("click", () => deleteWorkout(index))

    const buttonDiv = document.createElement("div")
    buttonDiv.classList.add("buttonStack")
    buttonDiv.appendChild(editButton)
    buttonDiv.appendChild(delButton)

    col1.appendChild(dateLabel)
    col3.appendChild(buttonDiv)

    row.appendChild(col1)
    row.appendChild(col2)
    row.appendChild(col3)
    workoutsContainer.appendChild(row)

    const lineRow = document.createElement('tr')
    const lineCol = document.createElement('td')
    lineCol.setAttribute("colspan", 3)
    const line = document.createElement('hr')
    lineCol.appendChild(line)
    lineRow.appendChild(lineCol)
    workoutsContainer.appendChild(lineRow)

}

function deleteWorkout(index){
    if (confirm("Delete Workout?")){
        workoutHistory.splice(index, 1)
        localStorage.setItem("workoutHistory", JSON.stringify(workoutHistory))
        window.location.reload()
        console.log("yo")
    }
}

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
        console.error("Could not enable offline mode:", error);
    });
}
