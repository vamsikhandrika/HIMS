async function loadLayout() {

    document.getElementById("sidebar").innerHTML =
        await (
            await fetch("../components/sidebar.html")
        ).text();

    document.getElementById("topbar").innerHTML =
        await (
            await fetch("../components/topbar.html")
        ).text();

}

loadLayout();
async function loadDashboardCounts() {

    const response = await fetch(
        "http://localhost:3000/dashboard/counts"
    );

    const data = await response.json();

   document.getElementById("totalPatients").innerText =
    data.patients;

document.getElementById("totalDoctors").innerText =
    data.doctors;

document.getElementById("totalAppointments").innerText =
    data.appointments;

document.getElementById("totalFollowups").innerText =
    data.followups;

    document.getElementById("todayAppointments").innerText =
    data.todayAppointments;

document.getElementById("todayPatients").innerText =
    data.todayPatients;

document.getElementById("todayConsultations").innerText =
    data.todayConsultations;

document.getElementById("todayRevenue").innerText =
    "₹" + data.todayRevenue;

}

loadDashboardCounts();