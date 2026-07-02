async function loadLayout(){

    document.getElementById("sidebar").innerHTML =
    await (await fetch("../components/sidebar.html")).text();

    document.getElementById("topbar").innerHTML =
    await (await fetch("../components/topbar.html")).text();

}

loadLayout();



async function loadDoctor(){

    const doctorId =
    localStorage.getItem("selectedDoctorId");

    const response =
    await fetch(

        `http://localhost:3000/doctors/${doctorId}`

    );

    const doctor =
    await response.json();

    if (doctor.photo) {

    document.getElementById("doctorPhoto").src =

    `http://localhost:3000/uploads/doctors/${doctor.photo}`;

} else {

    if (doctor.gender === "Male") {

        document.getElementById("doctorPhoto").src =

        "../images/default-male-doctor.png";

    } else {

        document.getElementById("doctorPhoto").src =

        "../images/default-female-doctor.png";

    }

}

    document.getElementById("doctorName").innerText =
    doctor.doctor_name;

    document.getElementById("doctorSpecialty").innerText =
    doctor.specialty;

    document.getElementById("doctorStatus").innerText =
    doctor.status;

    document.getElementById("doctorId").innerText =
    doctor.doctor_id;
document.getElementById("gender").value =
doctor.gender;
    document.getElementById("qualification").innerText =
    doctor.qualification;

    document.getElementById("registrationNumber").value =
doctor.registration_number;

   document.getElementById("experience").value =
doctor.experience;

   document.getElementById("consultationFee").value =
doctor.consultation_fee;
document.getElementById("mobile").value =
doctor.mobile;

document.getElementById("email").value =
doctor.email;

document.getElementById("address").value =
doctor.address;

    document.getElementById(
    "doctorQualification"
).innerText =
doctor.qualification;

}
async function loadDoctorStatistics(){

    const doctorId =
    localStorage.getItem("selectedDoctorId");

    const response =
    await fetch(

        `http://localhost:3000/doctors/${doctorId}/statistics`

    );

    const stats =
    await response.json();

    document.getElementById("todayAppointments").innerText =
    stats.todayAppointments;

    document.getElementById("todayPatients").innerText =
    stats.todayPatients;

    document.getElementById("totalPatients").innerText =
    stats.totalPatients;

    document.getElementById("monthlyRevenue").innerText =
    "₹" + stats.monthlyRevenue;

}
async function loadUpcomingAppointments(){

    const doctorId =
    localStorage.getItem("selectedDoctorId");

    const response =
    await fetch(

        `http://localhost:3000/doctors/${doctorId}/upcoming`

    );

    const appointments =
    await response.json();

    let html="";

    appointments.forEach(item=>{

        html += `

        <div class="appointment-item">

            <span class="appointment-time">

                ${item.appointment_time}

            </span>

            <span class="patient-name">

                ${item.patient_name}

            </span>

        </div>

        `;

    });

    document.getElementById(

        "upcomingAppointments"

    ).innerHTML = html;

}
async function loadRecentConsultations(){

    const doctorId =
    localStorage.getItem("selectedDoctorId");

    const response =
    await fetch(

        `http://localhost:3000/doctors/${doctorId}/recent-consultations`

    );

    const consultations =
    await response.json();

    let html="";

    consultations.forEach(item=>{

        html += `

        <div class="consultation-item">

            <span class="consultation-patient">

                ✔ ${item.patient_name}

            </span>

            <span class="consultation-date">

                ${item.date}

            </span>

        </div>

        `;

    });

    document.getElementById(

        "recentConsultations"

    ).innerHTML = html;

}
/*
-----------------------------------
Edit Doctor
-----------------------------------
*/

let editMode = false;

function editDoctor(){

    editMode = !editMode;

    const fields = [

        "gender",
        "qualification",
        "registrationNumber",
        "experience",
        "consultationFee",
        "mobile",
        "email",
        "address"

    ];

    fields.forEach(id=>{

        document.getElementById(id).disabled = !editMode;

    });

    const btn = event.target;

    if(editMode){

        btn.innerText = "Save";

        btn.onclick = saveDoctor;

    }

}
async function saveDoctor(){

    const doctorId =
    localStorage.getItem("selectedDoctorId");

    const body = {

        doctor_name:
        document.getElementById("doctorName").innerText,

        gender:
        document.getElementById("gender").value,

        qualification:
        document.getElementById("qualification").value,

        specialty:
        document.getElementById("doctorSpecialty").innerText,

         experience:
        document.getElementById("experience").value,

        registration_number:
        document.getElementById("registrationNumber").value,

        consultation_fee:
        document.getElementById("consultationFee").value,

        mobile:
        document.getElementById("mobile").value,

        email:
        document.getElementById("email").value,

        address:
        document.getElementById("address").value,

        status:
        document.getElementById("doctorStatus").innerText

    };

    const response = await fetch(

        `http://localhost:3000/doctors/${doctorId}`,

        {

            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(body)

        }

    );

    const result =
    await response.json();

    alert(result.message);

    editMode = false;

    loadDoctor();

}
loadDoctor();

loadDoctorStatistics();

loadUpcomingAppointments();

loadRecentConsultations();