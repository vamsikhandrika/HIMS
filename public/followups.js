loadFollowups();

async function loadFollowups() {

    const response =
        await fetch("/followups");

    const followups =
        await response.json();

    const tbody =
        document.querySelector(
            "#followupTable tbody"
        );

    tbody.innerHTML = "";

    followups.forEach(f => {

        tbody.innerHTML += `

        <tr>

            <td>${f.followup_id}</td>

            <td>${f.patient_id}</td>

            <td>${f.doctor_id}</td>

            <td>${f.due_date}</td>

            <td>${f.reason}</td>

            <td>${f.priority}</td>

            <td>${f.status}</td>

            <td>

                <button
                onclick="updateFollowupStatus(
                '${f.followup_id}',
                'Completed'
                )">

                Complete

                </button>

                <button
                onclick="updateFollowupStatus(
                '${f.followup_id}',
                'Cancelled'
                )">

                Cancel

                </button>

            </td>

        </tr>

        `;

    });

}
async function updateFollowupStatus(
    followupId,
    status
) {

    const response =
        await fetch(
            `/followups/status/${followupId}`,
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

    loadFollowups();

}