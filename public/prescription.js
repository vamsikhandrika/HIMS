const appointmentId =
localStorage.getItem(
    "selectedAppointment"
);

loadPrescription();

async function loadPrescription() {

    const response =
    await fetch(
        `http://localhost:3000/consultations/prescription/${appointmentId}`
    );

    const data =
    await response.json();

    document.getElementById(
        "prescription"
    ).innerHTML = `

    <h1>ABC Clinic</h1>

    <hr>

    <h2>Prescription</h2>

    <p>
    <b>Doctor:</b>
    Dr. ${data.doctor_name}
    </p>

    <p>
    <b>Specialty:</b>
    ${data.specialty}
    </p>

    <hr>

    <p>
    <b>Patient:</b>
    ${data.full_name}
    </p>

    <p>
    <b>Age:</b>
    ${data.age}
    </p>

    <p>
    <b>Gender:</b>
    ${data.gender}
    </p>

    <hr>

    <p>
    <b>Chief Complaint:</b><br>
    ${data.chief_complaint}
    </p>

    <p>
    <b>Diagnosis:</b><br>
    ${data.diagnosis}
    </p>

    <p>
    <b>Prescription:</b><br>
    ${data.prescription}
    </p>

    <p>
    <b>Advice:</b><br>
    ${data.advice}
    </p>

    <br><br>

    _______________________

    <br>

    Doctor Signature

    `;

}