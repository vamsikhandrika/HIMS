async function loadLayout() {

    document.getElementById("sidebar").innerHTML =
        await (await fetch("../components/sidebar.html")).text();

    document.getElementById("topbar").innerHTML =
        await (await fetch("../components/topbar.html")).text();

}

loadLayout();

/* ==========================================
   Open Patient Profile
========================================== */

function openProfile(patientId) {

    localStorage.setItem(
        "selectedPatientId",
        patientId
    );

    window.location.href =
        "/pages/patient-profile.html";

}

/* ==========================================
   Search Patient
========================================== */

async function searchPatient() {

    const keyword =
        document.getElementById("searchInput")
        .value
        .trim();

    if (keyword === "") {

        document.getElementById("result").innerHTML = "";

        return;

    }

    const response =
        await fetch(
            `http://localhost:3000/patients/search/${keyword}`
        );

    const patients =
        await response.json();

   if (patients.message) {

    document.getElementById("resultCount").innerText =
    "(0 Patients Found)";

    document.getElementById("result").innerHTML =

    `
    <tr>

        <td colspan="6"
        style="text-align:center;padding:40px;">

        No Patient Found

        </td>

    </tr>
    `;

    return;

}

    let html = "";

    patients.forEach(patient => {

        html += `

        <tr>

            <td>${patient.patient_id}</td>

            <td>${patient.full_name}</td>

            <td>${patient.mobile}</td>

            <td>${patient.age}</td>

            <td>${patient.gender}</td>

            <td>

                <button
                class="view-btn"
                onclick="openProfile('${patient.patient_id}')">

                View Profile

                </button>

            </td>

        </tr>

        `;

    });
document.getElementById("resultCount").innerText =

`(${patients.length} Patients Found)`;
    document.getElementById("result").innerHTML = html;

}

/* ==========================================
   Register Patient
========================================== */

async function savePatient() {

    const patient = {

        full_name:
        document.getElementById("full_name").value,

        mobile:
        document.getElementById("mobile").value,

        age:
        document.getElementById("age").value,

        gender:
        document.getElementById("gender").value,

        address:
        document.getElementById("address").value,

        blood_group:
        document.getElementById("blood_group").value,

        allergies:
        document.getElementById("allergies").value,

        remarks:
        document.getElementById("remarks").value

    };

    const response = await fetch(

        "http://localhost:3000/patients/register",

        {

            method: "POST",

            headers: {

                "Content-Type":
                "application/json"

            },

            body: JSON.stringify(patient)

        }

    );

    const result =
        await response.json();

   showToast(result.message);

if (

    result.message ===
    "Patient Registered Successfully"

) {

    // Automatically search the newly registered patient
    document.getElementById("searchInput").value =
        patient.mobile;

    searchPatient();

    // Clear registration form
    document
        .querySelectorAll(
            "input, textarea"
        )
        .forEach(item => {

            if(item.id !== "searchInput"){
                item.value = "";
            }

        });

    document.getElementById(
        "gender"
    ).selectedIndex = 0;

}

}
function showToast(message){

    const toast = document.createElement("div");

    toast.className = "toast";

    toast.innerText = message;

    document.body.appendChild(toast);

    setTimeout(()=>{

        toast.classList.add("show");

    },100);

    setTimeout(()=>{

        toast.remove();

    },3000);

}