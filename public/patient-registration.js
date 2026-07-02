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

    const response =
    await fetch(
        "http://localhost:3000/patients/register",
        {

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(patient)

        }
    );

    const data =
    await response.json();

    alert(data.message);

}