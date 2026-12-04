import { Workout } from "./classes/Workout.js";
import { SwimSet } from "./classes/SwimSet.js";

const addWorkoutButton = document.getElementById("addWorkout")
const workoutsContainer = document.getElementById("workoutsContainer")

addWorkoutButton.addEventListener("click", () =>{
    sessionStorage.setItem("currentWorkout", JSON.stringify(new Workout()));
    sessionStorage.removeItem("currentWorkoutId")
})

const workoutHistory = JSON.parse(localStorage.getItem("workoutHistory")) || []
workoutHistory.sort((a, b) => a.date.localeCompare(b.date))

for (const [index, workout] of workoutHistory.entries()){
    let totalDist = 0

    const headerRow = document.createElement("tr")
    headerRow.classList.add("headerRow")
    const headerCol = document.createElement("td")
    headerCol.setAttribute("colspan", "2")

    const headerLabel = document.createElement("label")
    headerLabel.classList.add("headerLabel")
    headerLabel.textContent = `${workout.date}`;

    headerCol.appendChild(headerLabel)
    headerRow.appendChild(headerCol)

    const setsRow = document.createElement("tr")
    setsRow.classList.add("swimSetRow")
    const col2 = document.createElement("td")
    const col3 = document.createElement("td")

    for (const savedSet of workout.sets){
        const swimSet = Object.assign(new SwimSet(), savedSet);
        const setLabel = document.createElement("label")
        totalDist += (swimSet.distance * swimSet.reps)
        setLabel.classList.add("setLabel")
        setLabel.textContent = swimSet.textify()
        col2.appendChild(setLabel)
    }

    headerLabel.textContent += ` - ${totalDist}m`

    const hours = Number(workout.durH) || 0;
    const minutes = Number(workout.durM) || 0;

    let time = [
            hours ? `${hours}h` : "",
            minutes ? `${minutes}m`: ""
        ].filter(Boolean).join(" ");

    if (time) headerLabel.textContent += ` - ${time}`

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "\u270F\uFE0F";
    editButton.classList.add("iconButton")
    editButton.setAttribute("aria-label", "Edit set");
    editButton.addEventListener("click", () => editWorkout(workout.id))

    const delButton = document.createElement("button");
    delButton.type = "button";
    delButton.textContent = "\u{1F5D1}\uFE0F";
    delButton.classList.add("iconButton")
    delButton.setAttribute("aria-label", "Delete set");
    delButton.addEventListener("click", () => deleteWorkout(workout.id))

    const buttonDiv = document.createElement("div")
    buttonDiv.classList.add("buttonStack")
    buttonDiv.appendChild(editButton)
    buttonDiv.appendChild(delButton)

    col3.appendChild(buttonDiv)

    setsRow.appendChild(col2)
    setsRow.appendChild(col3)
    workoutsContainer.appendChild(headerRow)
    workoutsContainer.appendChild(setsRow)

    if (index < workoutHistory.length -1){
        const lineRow = document.createElement('tr')
        const lineCol = document.createElement('td')
        lineCol.setAttribute("colspan", 3)
        const line = document.createElement('hr')
        lineCol.appendChild(line)
        lineRow.appendChild(lineCol)
        workoutsContainer.appendChild(lineRow)
    }

}

const scrollBox = document.getElementById("scrollBox")
scrollBox.scrollTop = scrollBox.scrollHeight - scrollBox.clientHeight
scrollBox.addEventListener("scroll", () => {
    scrollBox.classList.toggle("fadeTop", scrollBox.scrollTop > 0)
    scrollBox.classList.toggle("fadeBottom", (scrollBox.scrollTop + scrollBox.clientHeight) < scrollBox.scrollHeight)
});

function editWorkout(id){
    const workout = workoutHistory.find(workout => workout.id === id);
    if (!workout) return;

    sessionStorage.setItem("currentWorkout", JSON.stringify(workout));
    sessionStorage.setItem("currentWorkoutId", JSON.stringify(id));
    window.location.href="./pages/edit-workout.html";

}

function deleteWorkout(id){
    
    if (confirm("Delete Workout?")){
        const workoutHistory = JSON.parse(localStorage.getItem("workoutHistory")) || [];
        const workout = workoutHistory.find(workout => workout.id ===id);
        if(!workout) return;

        const index = workoutHistory.indexOf(workout);
        workoutHistory.splice(index, 1);
        localStorage.setItem("workoutHistory", JSON.stringify(workoutHistory));
        window.location.reload();
    }
}

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
        console.error("Could not enable offline mode:", error);
    });
}