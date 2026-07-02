const express = require("express");
const cors = require("cors");
const db = require("./db");
const patientRoutes = require("./routes/patients");
const appointmentRoutes = require("./routes/appointments");
const followupRoutes = require("./routes/followups");
const timelineRoutes = require("./routes/timeline");
const doctorRoutes = require("./routes/doctors");
const doctorScheduleRoutes =
require("./routes/doctorSchedule");
const clinicSettingsRoutes =
require("./routes/clinicSettings");
const consultationRoute =
require("./routes/consultations");
const dashboardRoutes =
require("./routes/dashboard");
const multer = require("multer");
const path = require("path");
const storage = multer.diskStorage({

    destination: function(req,file,cb){

        cb(null,"uploads/doctors");

    },

    filename:function(req,file,cb){

        const uniqueName =
        Date.now() +
        path.extname(file.originalname);

        cb(null,uniqueName);

    }

});

const upload = multer({

    storage:storage

});
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));
app.use("/patients", patientRoutes);
app.use("/appointments", appointmentRoutes);
app.use("/followups", followupRoutes);
app.use("/timeline", timelineRoutes);
app.use("/doctors", (req,res,next)=>{

    req.upload = upload;

    next();

}, doctorRoutes);
app.use(

    "/uploads",

    express.static("uploads")

);
app.use(
    "/doctor-schedule",
    doctorScheduleRoutes
);
app.use(
    "/clinic-settings",
    clinicSettingsRoutes
);
app.use(
    "/consultations",
    consultationRoute
);
app.use("/dashboard", dashboardRoutes);
app.get("/", (req, res) => {
    res.send("Clinic HIMS Server Running");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});