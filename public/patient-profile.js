const patientId =
    localStorage.getItem(
        "selectedPatientId"
    );

async function loadProfile(){

    const patientRes =
        await fetch(
            `http://localhost:3000/patients/${patientId}`
        );

    const patient =
        await patientRes.json();

    document.getElementById(
        "patientInfo"
    ).innerHTML = `

        <div class="today-card">

            <h2>${patient.full_name}</h2>

            <p>
            Patient ID:
            ${patient.patient_id}
            </p>

            <p>
            Mobile:
            ${patient.mobile}
            </p>

            <p>
            Age:
            ${patient.age}
            </p>

            <p>
            Gender:
            ${patient.gender}
            </p>

        </div>
    `;

    loadAppointments();
    loadFollowups();
    loadConsultationHistory();
}

async function loadAppointments(){

    const response =
        await fetch(
            `http://localhost:3000/appointments/patient/${patientId}`
        );

    const appointments =
        await response.json();

    let html = "";

    appointments.forEach(item => {

        html += `
        <div class="today-card">

            <b>${new Date(item.appointment_date).toLocaleDateString(
  "en-GB",
  {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }
)}</b>

            <p>
            ${item.visit_context}
            </p>

           <p>
  Status: ${item.status}
</p>

        </div>
        `;
    });

    document.getElementById(
        "appointments"
    ).innerHTML = html;
}

async function loadFollowups(){

    const response =
        await fetch(
            `http://localhost:3000/followups/patient/${patientId}`
        );

    const followups =
        await response.json();

    let html = "";

    followups.forEach(item => {

        html += `
        <div class="today-card">

           <b>${new Date(item.due_date).toLocaleDateString(
  "en-GB",
  {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }
)}</b>

            <p>
            ${item.reason}
            </p>

           <p>
  Status: ${item.status}
</p>

        </div>
        `;
    });

    document.getElementById(
        "followups"
    ).innerHTML = html;
}

loadProfile();
async function loadConsultationHistory() {

    const response =
    await fetch(
        `http://localhost:3000/consultations/history/${patientId}`
    );

    const consultations =
    await response.json();

    let html = "";

    consultations.forEach(item => {

        html += `

       <div
class="today-card"
onclick="viewConsultation('${item.consultation_id}')"
style="cursor:pointer;">
            <b>
            ${
                item.consultation_date
                ?
                new Date(item.consultation_date).toLocaleDateString(
                    "en-GB",
                    {
                        day:"2-digit",
                        month:"short",
                        year:"numeric"
                    }
                )
                :
                new Date(item.created_at).toLocaleDateString(
                    "en-GB",
                    {
                        day:"2-digit",
                        month:"short",
                        year:"numeric"
                    }
                )
            }
            </b>

            <p>
            Chief Complaint:
            ${item.chief_complaint || "-"}
            </p>

            <p>
            Diagnosis:
            ${item.diagnosis || "-"}
            </p>

            <p>
            Doctor:
            ${item.doctor_name}
            </p>

        </div>

        `;

    });

    document.getElementById(
        "consultationHistory"
    ).innerHTML = html;

}
function viewConsultation(consultationId) {

    localStorage.setItem(
        "selectedConsultationId",
        consultationId
    );

    window.location.href =
        "/pages/consultation-history.html";

}