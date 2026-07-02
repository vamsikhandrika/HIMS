async function loadLayout(){

    document.getElementById("sidebar").innerHTML =
    await (await fetch("../components/sidebar.html")).text();

    document.getElementById("topbar").innerHTML =
    await (await fetch("../components/topbar.html")).text();

}

loadLayout();
/*
------------------------------------
Doctor Photo Helper
------------------------------------
*/

function getDoctorPhoto(doc){

    if(doc.photo){

        return "http://localhost:3000/uploads/doctors/" + doc.photo;

    }

    if(doc.gender === "Male"){

        return "../images/default-male-doctor.png";

    }

    return "../images/default-female-doctor.png";

}
/*
------------------------------------
Search Doctor
------------------------------------
*/

async function searchDoctor(){

    const keyword =
    document.getElementById("searchInput").value.trim();

    if(keyword===""){

        document.getElementById("doctorTable").innerHTML="";

        document.getElementById("resultCount").innerText="(0)";

        return;

    }

    const response =
    await fetch(

        `http://localhost:3000/doctors/search/${keyword}`

    );

    const doctors =
    await response.json();

    if(doctors.message){

        document.getElementById("resultCount").innerText =
        "(0 Doctors Found)";

        document.getElementById("doctorTable").innerHTML =

        `
        <tr>

            <td colspan="6"
            style="text-align:center;padding:30px;">

            No Doctor Found

            </td>

        </tr>
        `;

        return;

    }

    document.getElementById("resultCount").innerText =

    `(${doctors.length} Doctors Found)`;

    let html="";

    doctors.forEach(doc=>{

        html += `

        <tr>

            <td>${doc.doctor_id}</td>

           <td>

<div class="doctor-info">

<img

src="${getDoctorPhoto(doc)}"

class="doctor-thumb">

<span>

${doc.doctor_name}

</span>

</div>

</td>

            <td>${doc.specialty}</td>

            <td>${doc.mobile}</td>

            <td>${doc.status}</td>

            <td>

                <button

                onclick="openProfile('${doc.doctor_id}')">

                View Profile

                </button>

            </td>

        </tr>

        `;

    });

    document.getElementById("doctorTable").innerHTML =
    html;

}

/*
------------------------------------
Register Doctor
------------------------------------
*/

async function saveDoctor(){

    const formData = new FormData();

    formData.append(
        "doctor_name",
        document.getElementById("doctor_name").value
    );
    formData.append(

    "gender",

    document.getElementById("gender").value

);

    formData.append(
        "qualification",
        document.getElementById("qualification").value
    );

    formData.append(
        "specialty",
        document.getElementById("specialty").value
    );

    formData.append(
        "registration_number",
        document.getElementById("registration_number").value
    );

    formData.append(
        "experience",
        document.getElementById("experience").value
    );

    formData.append(
        "consultation_fee",
        document.getElementById("consultation_fee").value
    );

    formData.append(
        "mobile",
        document.getElementById("mobile").value
    );

    formData.append(
        "email",
        document.getElementById("email").value
    );

    formData.append(
        "address",
        document.getElementById("address").value
    );

    formData.append(
        "status",
        document.getElementById("status").value
    );

    const photo =
    document.getElementById("photo").files[0];

    if(photo){

        formData.append(
            "photo",
            photo
        );

    }

    const response = await fetch(

        "http://localhost:3000/doctors/register",

        {

            method:"POST",

            body:formData

        }

    );

    const result =
    await response.json();

    showToast(result.message);

    if(result.message==="Doctor Registered Successfully"){

        document.getElementById("searchInput").value =
        document.getElementById("mobile").value;

        searchDoctor();

        document
        .querySelectorAll("input, textarea")
        .forEach(item=>{

            if(
                item.id!=="searchInput"
            ){

                item.value="";

            }

        });

        document.getElementById("status").selectedIndex=0;

    }

}
/*
------------------------------------
Doctor Profile
------------------------------------
*/

function openProfile(doctorId){

    localStorage.setItem(

        "selectedDoctorId",

        doctorId

    );

    window.location.href =
    "/pages/doctor-profile.html";

}

/*
------------------------------------
Toast
------------------------------------
*/

function showToast(message){

    const toast =
    document.createElement("div");

    toast.className="toast";

    toast.innerText=message;

    document.body.appendChild(toast);

    setTimeout(()=>{

        toast.classList.add("show");

    },100);

    setTimeout(()=>{

        toast.remove();

    },3000);

}