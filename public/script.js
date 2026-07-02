console.log("script loaded");

async function searchPatient() {

    const mobile =
        document.getElementById("mobile").value;

    const response =
        await fetch(
            `http://localhost:3000/patients/mobile/${mobile}`
        );

    const data = await response.json();

    document.getElementById("result").innerHTML = `

    <h3>Patient Found</h3>

    <p><b>ID:</b> ${data.patient_id}</p>
    <p><b>Name:</b> ${data.full_name}</p>
    <p><b>Age:</b> ${data.age}</p>
    <p><b>Gender:</b> ${data.gender}</p>

    <br>

    <button onclick="bookAppointment('${data.patient_id}')">
        Book Appointment
    </button>

    <button onclick="viewTimeline('${data.patient_id}')">
        View Timeline
    </button>

    `;
}

function bookAppointment(patientId){

    localStorage.setItem(
        "selectedPatientId",
        patientId
    );

    window.location.href =
        "/pages/appointment.html";
}

function viewTimeline(patientId) {

    localStorage.setItem(
        "selectedPatientId",
        patientId
    );

    window.location.href =
        "/pages/timeline.html";
}
async function loadTodayAppointments(){

    const response =
        await fetch(
            "http://localhost:3000/appointments/today/list"
        );

    const data =
        await response.json();

    let html = '<div class="today-grid">';
    data.forEach(item => {

    html += `
        <div class="today-card">
            <b>${item.appointment_time}</b><br>
            Patient: ${item.patient_id}<br>
            Doctor: ${item.doctor_id}
        </div>
    `;
});

html += '</div>';
document.getElementById(
    "todayAppointments"
).innerHTML = html;

    document.getElementById(
        "todayAppointments"
    ).innerHTML = html;
}
loadTodayAppointments();