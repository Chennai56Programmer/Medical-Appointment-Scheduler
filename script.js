const calendarView = document.getElementById("calendarView");
const dashboardView = document.getElementById("dashboardView");
const calendarBtn = document.getElementById("calendarViewBtn");
const dashboardBtn = document.getElementById("dashboardViewBtn");

const monthTitle = document.getElementById("currentMonth");
const calendarDays = document.getElementById("calendarDays");
const dashboardTable = document.getElementById("dashboardTable");

const modal = document.getElementById("appointmentModal");
const openBtn = document.getElementById("openModalBtn");
const closeBtn = document.getElementById("closeModal");
const saveBtn = document.getElementById("saveBtn");

const nameInput = document.getElementById("patientName");
const dateInput = document.getElementById("appointmentDate");
const timeInput = document.getElementById("appointmentTime");

const doctorInput = document.getElementById("doctorName");
const hospitalInput = document.getElementById("hospitalName");
const specialityInput = document.getElementById("speciality");

let currentDate = new Date();
let appointments = [];
let editIndex = null;

/* -------- DETAILS MODAL (VIEW ONLY) -------- */
const detailsModal = document.getElementById("detailsModal");
const closeDetails = document.getElementById("closeDetails");
const closeDetailsBtn = document.getElementById("closeDetailsBtn");

const dPatient = document.getElementById("dPatient");
const dDoctor = document.getElementById("dDoctor");
const dHospital = document.getElementById("dHospital");
const dSpeciality = document.getElementById("dSpeciality");
const dDate = document.getElementById("dDate");
const dTime = document.getElementById("dTime");

function openDetails(a) {
  dPatient.textContent = a.name;
  dDoctor.textContent = a.doctor;
  dHospital.textContent = a.hospital;
  dSpeciality.textContent = a.speciality;
  dDate.textContent = a.date;
  dTime.textContent = a.time;

  detailsModal.style.display = "flex";
}

closeDetails.onclick = () => (detailsModal.style.display = "none");
closeDetailsBtn.onclick = () => (detailsModal.style.display = "none");


/* -------- Toggle Views -------- */
calendarBtn.onclick = () => {
  calendarView.classList.remove("hidden");
  dashboardView.classList.add("hidden");
};

dashboardBtn.onclick = () => {
  dashboardView.classList.remove("hidden");
  calendarView.classList.add("hidden");
  renderDashboard();
};

calendarBtn.addEventListener("click", () => {
  calendarBtn.classList.add("active");
  dashboardBtn.classList.remove("active");
});

dashboardBtn.addEventListener("click", () => {
  dashboardBtn.classList.add("active");
  calendarBtn.classList.remove("active");
});


/* -------- Calendar -------- */
function renderCalendar() {
  calendarDays.innerHTML = "";

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();

  monthTitle.textContent = currentDate.toLocaleString("default", {
    month: "long",
    year: "numeric"
  });

  // previous month filler
  for (let i = firstDay - 1; i >= 0; i--) {
    const cell = document.createElement("div");
    cell.className = "day-cell other-month";

    const dateNum = document.createElement("div");
    dateNum.className = "date-number";
    dateNum.textContent = prevMonthDays - i;

    cell.appendChild(dateNum);
    calendarDays.appendChild(cell);
  }

  // current month days
  for (let day = 1; day <= daysInMonth; day++) {
    const cell = document.createElement("div");
    cell.className = "day-cell";

    const dateNum = document.createElement("div");
    dateNum.className = "date-number";
    dateNum.textContent = day;

    cell.appendChild(dateNum);

    const key = `${year}-${month}-${day}`;

    appointments
      .filter(a => a.key === key)
      .forEach((a, index) => {
        const appt = document.createElement("div");
        appt.className = "appointment";

        appt.innerHTML = `
          <span onclick="editAppointment(${index})">✏️</span>
          <span class="appt-view">${a.name} — ${a.time}</span>
          <span onclick="deleteAppointment(${index})">🗑️</span>
        `;

        // clicking the middle part opens details
        appt.querySelector(".appt-view").onclick = () => openDetails(a);

        cell.appendChild(appt);
      });

    calendarDays.appendChild(cell);
  }

  // next month filler
  const totalCells = firstDay + daysInMonth;
  const remainder = totalCells % 7;

  if (remainder !== 0) {
    const fill = 7 - remainder;

    for (let d = 1; d <= fill; d++) {
      const cell = document.createElement("div");
      cell.className = "day-cell other-month";

      const dateNum = document.createElement("div");
      dateNum.className = "date-number";
      dateNum.textContent = d;

      cell.appendChild(dateNum);
      calendarDays.appendChild(cell);
    }
  }
}


/* -------- Dashboard -------- */
function renderDashboard() {
  dashboardTable.innerHTML = "";

  appointments.forEach((a, i) => {
    dashboardTable.innerHTML += `
      <tr>
        <td>${a.name}</td>
        <td>${a.doctor}</td>
        <td>${a.hospital}</td>
        <td>${a.speciality}</td>
        <td>${a.date}</td>
        <td>${a.time}</td>
        <td>
          <span onclick="editAppointment(${i})">✏️</span>
          <span onclick="deleteAppointment(${i})">🗑️</span>
        </td>
      </tr>
    `;
  });
}


/* -------- Modal -------- */
openBtn.onclick = () => {
  editIndex = null;

  nameInput.value = "";
  doctorInput.value = "";
  hospitalInput.value = "";
  specialityInput.value = "";
  dateInput.value = "";
  timeInput.value = "";

  modal.style.display = "flex";
};

closeBtn.onclick = () => (modal.style.display = "none");

saveBtn.onclick = () => {
  if (!dateInput.value || !timeInput.value || !nameInput.value) {
    alert("Please fill patient name, date, and time.");
    return;
  }

  const d = new Date(dateInput.value);
  const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

  const data = {
    name: nameInput.value,
    doctor: doctorInput.value,
    hospital: hospitalInput.value,
    speciality: specialityInput.value,
    time: timeInput.value,
    date: dateInput.value,
    key
  };

  if (editIndex !== null) {
    appointments[editIndex] = data;
  } else {
    appointments.push(data);
  }

  modal.style.display = "none";
  renderCalendar();
  renderDashboard();
};


/* -------- Actions -------- */
window.editAppointment = index => {
  const a = appointments[index];
  editIndex = index;

  nameInput.value = a.name;
  doctorInput.value = a.doctor;
  hospitalInput.value = a.hospital;
  specialityInput.value = a.speciality;
  dateInput.value = a.date;
  timeInput.value = a.time;

  modal.style.display = "flex";
};

window.deleteAppointment = index => {
  appointments.splice(index, 1);
  renderCalendar();
  renderDashboard();
};


/* -------- Month Nav -------- */
document.getElementById("prevMonth").onclick = () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar();
};

document.getElementById("nextMonth").onclick = () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar();
};

modal.style.display = "none";
renderCalendar();
