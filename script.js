// Ambil elemen dari HTML
const timeInput = document.getElementById("timeInput");
const activityInput = document.getElementById("activityInput");
const list = document.getElementById("plannerList");
const button = document.getElementById("addBtn");

// Array untuk menyimpan jadwal
let planner = [];

// Ambil data dari Local Storage saat halaman dibuka
const savedData = localStorage.getItem("plannerData");
if (savedData) {
planner = JSON.parse(savedData);
renderPlanner();
}

// Event tombol tambah
button.addEventListener("click", function () {
const time = timeInput.value;
const activity = activityInput.value;


// Validasi
if (time === "" || activity === "") {
    alert("Jam dan kegiatan harus diisi!");
    return;
}

// Buat object jadwal
const newSchedule = {
    time: time,
    activity: activity,
    completed: false
};

// Simpan ke array
planner.push(newSchedule);

// Simpan ke Local Storage
saveToLocalStorage();

// Tampilkan ulang
renderPlanner();

// Kosongkan input
timeInput.value = "";
activityInput.value = "";


});

// Fungsi render ke halaman
function renderPlanner() {

    planner.sort(function (a, b){
        return a.time.localeCompare(b.time);
    });

    list.innerHTML = "";

    planner.forEach(function (item, index) {

        const li = document.createElement("li");

        li.className = "flex justify-between items-center bg-blue-50 border-l-4 border-pink-400 p-3 rounded-lg shadow-sm";

        li.innerHTML = `
            <div>
                <p class="font-semibold text-blue-700">${item.time}</p>
                <p class="${item.completed ? 'line-through text-gray-400' : 'text-gray-700'}">
                    ${item.activity}
                </p>
            </div>
            <div class="flex gap-2">
                <button class="text-green-500 font-bold">✓</button>
                <button class="text-pink-500 font-bold">✕</button>
            </div>
        `;

        const doneBtn = li.querySelector("button:first-child");
        const deleteBtn = li.querySelector("button:last-child");

        doneBtn.addEventListener("click", function () {
            planner[index].completed = !planner[index].completed;
            saveToLocalStorage();
            renderPlanner();
        });

        deleteBtn.addEventListener("click", function () {
            planner.splice(index, 1);
            saveToLocalStorage();
            renderPlanner();
        });

        list.appendChild(li);
    });
}

// Fungsi simpan ke Local Storage
function saveToLocalStorage() {
localStorage.setItem("plannerData", JSON.stringify(planner));
}
