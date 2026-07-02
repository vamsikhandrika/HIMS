const appointmentId =
localStorage.getItem("selectedAppointment");

loadConsultation();

async function loadConsultation(){

    const response =
    await fetch(
        `http://localhost:3000/consultations/details/${appointmentId}`
    );

    const data =
    await response.json();

    document.getElementById(
        "consultationDetails"
    ).innerHTML = `

    <h2>${data.full_name}</h2>

    <p><b>Patient ID:</b>
    ${data.patient_id}</p>

    <p><b>Age:</b>
    ${data.age}</p>

    <p><b>Gender:</b>
    ${data.gender}</p>

    <p><b>Mobile:</b>
    ${data.mobile}</p>

    <hr>

    <p><b>Doctor:</b>
    ${data.doctor_name}</p>

    <p><b>Specialty:</b>
    ${data.specialty}</p>

    <hr>

    <p><b>Date:</b>
${new Date(data.appointment_date).toLocaleDateString(
    "en-GB",
    {
        day: "2-digit",
        month: "short",
        year: "numeric"
    }
)}
</p>

    <p><b>Time:</b>
    ${data.appointment_time}</p>

    <p><b>Visit Type:</b>
    ${data.visit_type}</p>

    <p><b>Visit Context:</b>
    ${data.visit_context}</p>

    `;

}
async function saveConsultation() {

    const chiefComplaint =
        document.getElementById(
            "chiefComplaint"
        ).value;

    const diagnosis =
        document.getElementById(
            "diagnosis"
        ).value;

    const prescription =
        document.getElementById(
            "prescription"
        ).value;

    const advice =
        document.getElementById(
            "advice"
        ).value;

    const response =
        await fetch(
            "http://localhost:3000/consultations",
            {
                method: "POST",

                headers: {
                    "Content-Type":
                    "application/json"
                },

                body: JSON.stringify({

                    appointment_id:
                    appointmentId,

                    chief_complaint:
                    chiefComplaint,

                    diagnosis:
                    diagnosis,

                    prescription:
                    prescription,

                    advice:
                    advice

                })

            }
        );

    const result =
        await response.json();

    alert(result.message);

}