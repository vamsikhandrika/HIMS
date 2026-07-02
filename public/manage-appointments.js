let selectedPatientId = "";
let selectedDoctorId = "";
loadAppointments();

async function loadAppointments() {

    const response =
        await fetch("/appointments/all");

    const appointments =
        await response.json();

    const tbody =
        document.querySelector("#appointmentTable tbody");

    tbody.innerHTML = "";

    appointments.forEach(a => {

        tbody.innerHTML += `
        <tr>

            <td>${a.appointment_id}</td>
            <td>${a.patient_id}</td>
            <td>${a.doctor_id}</td>

            <td>${a.appointment_date}</td>
            <td>${a.appointment_time}</td>

            <td>${a.status}</td>

            <td>

                <button
                onclick="updateStatus(
                '${a.appointment_id}',
                'Completed'
                )">

                Complete

                </button>

                <button
                onclick="updateStatus(
                '${a.appointment_id}',
                'Cancelled'
                )">

                Cancel

                </button>
                <button
    onclick="createFollowup(
    '${a.patient_id}',
    '${a.doctor_id}'
    )">

    Follow-up

    </button>
    <button
onclick="openConsultation(
'${a.appointment_id}'
)">
Consultation
</button>
<button
onclick="openPrescription(
'${a.appointment_id}'
)">
Prescription
</button>

            </td>

        </tr>
        `;
    });

}
async function updateStatus(
    appointmentId,
    status
) {

    const response =
        await fetch(
            `/appointments/status/${appointmentId}`,
            {
                method: "PUT",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body: JSON.stringify({
                    status
                })
            }
        );

    const result =
        await response.json();

    alert(result.message);
    loadAppointments();
}
function openConsultation(appointmentId) {

    localStorage.setItem(
        "selectedAppointment",
        appointmentId
    );

    window.location.href =
        "/pages/consultation.html";

}
function openPrescription(
    appointmentId
) {

    localStorage.setItem(
        "selectedAppointment",
        appointmentId
    );

    window.location.href =
    "/pages/prescription.html";

}
    
function createFollowup(
    patientId,
    doctorId
) {

    selectedPatientId =
        patientId;

    selectedDoctorId =
        doctorId;

    document.getElementById(
        "followupModal"
    ).style.display = "block";

}

function closeFollowupModal() {

    document.getElementById(
        "followupModal"
    ).style.display = "none";

}

async function saveFollowup() {

    const dueDate =
        document.getElementById(
            "followupDate"
        ).value;

    const reason =
        document.getElementById(
            "followupReason"
        ).value;

    const priority =
        document.getElementById(
            "followupPriority"
        ).value;

    if (!dueDate) {
        alert("Select Date");
        return;
    }

    if (!reason) {
        alert("Enter Reason");
        return;
    }

    const followupId =
        "F" +
        Date.now();

    const response =
        await fetch(
            "/followups",
            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body: JSON.stringify({

                    followup_id:
                        followupId,

                    patient_id:
                        selectedPatientId,

                    doctor_id:
                        selectedDoctorId,

                    due_date:
                        dueDate,

                    reason:
                        reason,

                    priority:
                        priority,

                    status:
                        "Pending"

                })

            }
        );

    const result =
        await response.json();

    alert(result.message);

    closeFollowupModal();

}