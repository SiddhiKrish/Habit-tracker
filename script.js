// Get habits from LocalStorage or create empty array
let habits = JSON.parse(localStorage.getItem("habits")) || [];

// Save habits to LocalStorage
function saveHabits() {
  localStorage.setItem("habits", JSON.stringify(habits));
}

// Display habits on screen
function renderHabits() {

  let list = document.getElementById("habitList");
  list.innerHTML = "";

  let completed = 0;

  habits.forEach((habit, index) => {

    if (habit.completed) {
      completed++;
    }

    let li = document.createElement("li");

    li.className =
      "flex justify-between items-center bg-purple-50 p-2 rounded";

    li.innerHTML = `
      <div class="flex items-center gap-2">

        <input type="checkbox"
        ${habit.completed ? "checked" : ""}
        onclick="toggleHabit(${index})">

        <span class="${habit.completed ? "line-through text-gray-400" : ""}">
          ${habit.name}
        </span>

      </div>

      <button
      onclick="deleteHabit(${index})"
      class="text-red-500 text-sm hover:text-red-700">
      Delete
      </button>
    `;

    list.appendChild(li);

  });

  document.getElementById("progress").innerText =
    `Completed ${completed} / ${habits.length} habits`;

}

// Add new habit
function addHabit() {

  let input = document.getElementById("habitInput");
  let text = input.value.trim();

  if (text === "") return;

  habits.push({
    name: text,
    completed: false
  });

  input.value = "";

  saveHabits();
  renderHabits();
}

// Toggle checkbox
function toggleHabit(index) {

  habits[index].completed = !habits[index].completed;

  saveHabits();
  renderHabits();

}

// Delete habit
function deleteHabit(index) {

  habits.splice(index, 1);

  saveHabits();
  renderHabits();

}

// Enter key se habit add ho
document.getElementById("habitInput")
.addEventListener("keypress", function(e){

  if(e.key === "Enter"){
    addHabit();
  }

});

// Load habits when page opens
renderHabits();