const patientId =
localStorage.getItem("selectedPatientId");

loadHistory();

async function loadHistory() {

    const response =
    await fetch(
        `http://localhost:3000/consultations/history/${patientId}`
    );

    const history =
    await response.json();

    let html = "";

    history.forEach(item => {

        html += `

        <div style="
            border:1px solid #ccc;
            padding:15px;
            margin:15px;
        ">

           <h3>
${
    item.consultation_date
        ? new Date(item.consultation_date).toLocaleDateString(
            "en-GB",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        )
        : new Date(item.created_at).toLocaleDateString(
            "en-GB",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        )
}
</h3>

            <p><b>Doctor:</b>
            ${item.doctor_name}</p>

            <p><b>Chief Complaint:</b>
            ${item.chief_complaint || "-"}</p>

            <p><b>Diagnosis:</b>
            ${item.diagnosis || "-"}</p>

            <p><b>Prescription:</b>
            ${item.prescription || "-"}</p>

            <p><b>Advice:</b>
            ${item.advice || "-"}</p>

        </div>

        `;

    });

    document.getElementById(
        "historyContainer"
    ).innerHTML = html;

}