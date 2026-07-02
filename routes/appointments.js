const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/", (req, res) => {

    const {
        appointment_id,
        patient_id,
        doctor_id,
        appointment_date,
        appointment_time,
        visit_type,
        visit_context,
        status
    } = req.body;
let session_type = "Morning";

if (appointment_time >= "17:00") {
    session_type = "Evening";
}
const scheduleSql = `
SELECT *
FROM doctor_schedule
WHERE doctor_id = ?
AND schedule_date = ?
`;
db.query(
    scheduleSql,
    [doctor_id, appointment_date],
    (err, schedules) => {

        if (err) {
            return res.status(500).json({
                message: "Error Checking Schedule"
            });
        }

        if (schedules.length === 0) {
            return res.status(400).json({
                message: "No Schedule Found"
            });
        }

        const schedule = schedules[0];
        let capacity = 0;

if (session_type === "Morning") {
    capacity = schedule.morning_capacity;
} else {
    capacity = schedule.evening_capacity;
}
const countSql = `
SELECT COUNT(*) AS total
FROM appointments
WHERE doctor_id = ?
AND appointment_date = ?
AND session_type = ?
`;

db.query(
    countSql,
    [doctor_id, appointment_date, session_type],
    (err, countResult) => {

        if (err) {
            return res.status(500).json({
                message: "Error Checking Capacity"
            });
        }

        const booked = countResult[0].total;
        console.log("COUNT RESULT =", countResult);
console.log("BOOKED =", booked);
console.log("CAPACITY =", capacity);
console.log("SESSION =", session_type);
        console.log("Doctor:", doctor_id);
console.log("Date:", appointment_date);
console.log("Session:", session_type);
console.log("Capacity:", capacity);
console.log("Booked:", booked);

        if (booked >= capacity) {
            return res.status(400).json({
                message: session_type + " Session Full"
            });
        }
    const sql = `
        INSERT INTO appointments
        (
            appointment_id,
            patient_id,
            doctor_id,
            appointment_date,
            appointment_time,
            visit_type,
            visit_context,
            status,
            session_type
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    
    db.query(
        sql,
        [
            appointment_id,
            patient_id,
            doctor_id,
            appointment_date,
            appointment_time,
            visit_type,
            visit_context,
            status,
            session_type
        ],
        (err, result) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    message: "Error Booking Appointment"
                });
            }

            res.json({
                message: "Appointment Booked Successfully"
            });
        }
    );
});
    });
});
    
router.get("/count/all", (req, res) => {

    const sql =
        "SELECT COUNT(*) AS total FROM appointments";

    db.query(sql, (err, results) => {

        if (err) {

            return res.status(500).json({
                message: "Error Counting Appointments"
            });

        }

        res.json(results[0]);

    });

});
router.get("/patient/:patient_id", (req, res) => {

    const patient_id = req.params.patient_id;

    const sql = `
        SELECT *
        FROM appointments
        WHERE patient_id = ?
        ORDER BY appointment_date DESC
    `;

    db.query(sql, [patient_id], (err, results) => {

        if (err) {

            return res.status(500).json({
                message: "Error Fetching Appointments"
            });

        }

        res.json(results);

    });

});
router.get("/today/list", (req, res) => {

    const sql = `
        SELECT
            appointment_id,
            patient_id,
            doctor_id,
            appointment_time,
            status
        FROM appointments
        WHERE appointment_date = CURDATE()
        ORDER BY appointment_time ASC
    `;

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Error Fetching Today's Appointments"
            });
        }

        res.json(results);
    });

});
router.get(
    "/check-slot/:doctorId/:date/:time",
    (req, res) => {

        const doctorId =
            req.params.doctorId;

        const date =
            req.params.date;

        const time =
            req.params.time;

        const sql = `
        SELECT *
        FROM appointments
        WHERE doctor_id = ?
        AND appointment_date = ?
        AND appointment_time = ?
        `;

        db.query(
            sql,
            [
                doctorId,
                date,
                time
            ],
            (err, result) => {

                if(err){
                    return res.status(500).json({
                        message:
                        "Database Error"
                    });
                }

                res.json(result);
            }
        );
    }
);
router.get("/all", (req, res) => {

    const sql = `
    SELECT *
    FROM appointments
    ORDER BY appointment_date DESC
    `;

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Error Fetching Appointments"
            });
        }

        res.json(results);

    });

});
router.put("/status/:appointment_id", (req, res) => {

    const appointment_id =
        req.params.appointment_id;

    const { status } =
        req.body;

    const sql = `
    UPDATE appointments
    SET status = ?
    WHERE appointment_id = ?
    `;

    db.query(
        sql,
        [status, appointment_id],
        (err, result) => {

            if (err) {

                return res.status(500).json({
                    message:
                        "Error Updating Status"
                });

            }

            res.json({
                message:
                    "Status Updated Successfully"
            });

        }
    );

});
router.get("/count/today", (req, res) => {

    const sql = `
        SELECT COUNT(*) AS total
        FROM appointments
        WHERE appointment_date = CURDATE()
    `;

    db.query(sql, (err, results) => {

        if (err) {

            return res.status(500).json({
                message: "Error Counting Today's Appointments"
            });

        }

        res.json(results[0]);

    });

});
module.exports = router;