const patientId =
    localStorage.getItem("selectedPatientId");

async function loadTimeline() {

    const appointmentResponse =
        await fetch(
            `http://localhost:3000/appointments/patient/${patientId}`
        );

    const appointments =
        await appointmentResponse.json();

    const followupResponse =
        await fetch(
            `http://localhost:3000/followups/patient/${patientId}`
        );

    const followups =
        await followupResponse.json();

    let timeline = [];

    appointments.forEach(item => {

        timeline.push({

            type: "Appointment",

            date: item.appointment_date,

            title:
                item.visit_context || "Clinic Visit",

            status:
                item.status

        });

    });

    followups.forEach(item => {

        timeline.push({

            type: "Follow-Up",

            date: item.due_date,

            title:
                item.reason,

            status:
                item.status,

            priority:
                item.priority

        });

    });

    timeline.sort(
        (a, b) =>
            new Date(b.date) -
            new Date(a.date)
    );

    let html = "";

    timeline.forEach(item => {

        html += `

        <div class="today-card">

            <h3>
                ${item.type}
            </h3>

            <p>

                <b>Date:</b>

                ${new Date(item.date).toLocaleDateString(
                    "en-GB",
                    {
                        day: "2-digit",
                        month: "short",
                        year: "numeric"
                    }
                )}

            </p>

            <p>

                <b>Details:</b>

                ${item.title}

            </p>

            ${
                item.priority
                ?
                `<p><b>Priority:</b> ${item.priority}</p>`
                :
                ""
            }

            <p>

                <b>Status:</b>

                ${item.status}

            </p>

        </div>

        `;

    });

    document.getElementById(
        "timelineContainer"
    ).innerHTML = html;

}

loadTimeline();