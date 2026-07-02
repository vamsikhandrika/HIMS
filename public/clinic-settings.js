console.log("clinic-settings.js loaded");
async function loadSettings(){

    const response =
    await fetch(
        "http://localhost:3000/clinic-settings"
    );

    const data =
    await response.json();

    document.getElementById(
        "clinic_name"
    ).value =
    data.clinic_name;

    document.getElementById(
        "phone"
    ).value =
    data.phone;

    document.getElementById(
        "address"
    ).value =
    data.address;

    document.getElementById(
        "morning_enabled"
    ).checked =
    data.morning_enabled;

    document.getElementById(
        "morning_start"
    ).value =
    data.morning_start;

    document.getElementById(
        "morning_end"
    ).value =
    data.morning_end;

    document.getElementById(
        "evening_enabled"
    ).checked =
    data.evening_enabled;

    document.getElementById(
        "evening_start"
    ).value =
    data.evening_start;

    document.getElementById(
        "evening_end"
    ).value =
    data.evening_end;
}

loadSettings();
async function saveSettings(){

    const data = {

        clinic_name:
        document.getElementById(
            "clinic_name"
        ).value,

        phone:
        document.getElementById(
            "phone"
        ).value,

        address:
        document.getElementById(
            "address"
        ).value,
        monday:
document.getElementById("monday").checked,

tuesday:
document.getElementById("tuesday").checked,

wednesday:
document.getElementById("wednesday").checked,

thursday:
document.getElementById("thursday").checked,

friday:
document.getElementById("friday").checked,

saturday:
document.getElementById("saturday").checked,

sunday:
document.getElementById("sunday").checked,

        morning_enabled:
        document.getElementById(
            "morning_enabled"
        ).checked,

        morning_start:
        document.getElementById(
            "morning_start"
        ).value,

        morning_end:
        document.getElementById(
            "morning_end"
        ).value,

        evening_enabled:
        document.getElementById(
            "evening_enabled"
        ).checked,

        evening_start:
        document.getElementById(
            "evening_start"
        ).value,

        evening_end:
        document.getElementById(
            "evening_end"
        ).value
    };

    const response =
    await fetch(
        "http://localhost:3000/clinic-settings",
        {
            method: "PUT",
            headers: {
                "Content-Type":
                "application/json"
            },
            body:
            JSON.stringify(data)
        }
    );

    const result =
    await response.json();

    alert(result.message);
}