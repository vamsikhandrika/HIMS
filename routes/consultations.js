const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/details/:appointment_id", (req, res) => {

    const appointment_id = req.params.appointment_id;

   const sql = `
SELECT

    a.appointment_id,
    a.appointment_date,
    a.appointment_time,
    a.visit_type,
    a.visit_context,

    p.patient_id,
    p.full_name,
    p.mobile,
    p.age,
    p.gender,

    d.doctor_id,
    d.doctor_name,
    d.specialty

FROM appointments a

JOIN patients p
ON a.patient_id = p.patient_id

JOIN doctors d
ON a.doctor_id = d.doctor_id

WHERE a.appointment_id = ?
`;

    db.query(
        sql,
        [appointment_id],
        (err, results) => {

            if (err) {

                console.log(err);

                return res.status(500).json({
                    message: "Error Fetching Consultation Details"
                });

            }

            if (results.length === 0) {

                return res.status(404).json({
                    message: "Appointment Not Found"
                });

            }

            res.json(results[0]);

        }
    );

});
router.get("/history/:patient_id", (req, res) => {

    const patient_id = req.params.patient_id;

    const sql = `
    SELECT

        c.consultation_id,
        c.consultation_date,
        c.chief_complaint,
        c.diagnosis,
        c.prescription,
        c.advice,
        c.created_at,

        d.doctor_name

    FROM consultations c

    JOIN doctors d
    ON c.doctor_id = d.doctor_id

    WHERE c.patient_id = ?

    ORDER BY c.created_at DESC
    `;

    db.query(

        sql,

        [patient_id],

        (err, results) => {

            if (err) {

                console.log(err);

                return res.status(500).json({
                    message: "Error Fetching Consultation History"
                });

            }

            res.json(results);

        }

    );

});
router.post("/", (req, res) => {

    const {

        appointment_id,
        chief_complaint,
        diagnosis,
        prescription,
        advice

    } = req.body;

    db.query(

        `SELECT patient_id, doctor_id
         FROM appointments
         WHERE appointment_id = ?`,

        [appointment_id],

        (err, appointmentResults) => {

            if (err) {

                console.log(err);

                return res.status(500).json({
                    message: "Database Error"
                });

            }

            if (appointmentResults.length === 0) {

                return res.status(404).json({
                    message: "Appointment Not Found"
                });

            }

            const patientId =
            appointmentResults[0].patient_id;

            const doctorId =
            appointmentResults[0].doctor_id;

            const consultationId =
            "C" + Date.now();

            db.query(

                `INSERT INTO consultations
                (
                    consultation_id,
                    appointment_id,
                    patient_id,
                    doctor_id,
                    chief_complaint,
                    diagnosis,
                    prescription,
                    advice
                )

                VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,

                [

                    consultationId,
                    appointment_id,
                    patientId,
                    doctorId,
                    chief_complaint,
                    diagnosis,
                    prescription,
                    advice

                ],

                (err) => {

                    if (err) {

                        console.log(err);

                        return res.status(500).json({
                            message: "Error Saving Consultation"
                        });

                    }

                    res.json({
                        message: "Consultation Saved Successfully"
                    });

                }

            );

        }

    );



   
});
router.get("/prescription/:appointment_id", (req, res) => {

    const appointmentId =
    req.params.appointment_id;

    const sql = `

SELECT

    p.full_name,
    p.age,
    p.gender,

    d.doctor_name,
    d.specialty,

    c.consultation_date,
    c.chief_complaint,
    c.diagnosis,
    c.prescription,
    c.advice

FROM consultations c

JOIN patients p
ON c.patient_id = p.patient_id

JOIN doctors d
ON c.doctor_id = d.doctor_id

WHERE c.appointment_id = ?

ORDER BY c.created_at DESC

LIMIT 1

`;

    db.query(

        sql,

        [appointmentId],

        (err, result) => {

            if (err) {

                console.log(err);

                return res.status(500).json({
                    message: "Database Error"
                });

            }

            if (result.length === 0) {

                return res.status(404).json({
                    message: "Prescription Not Found"
                });

            }

            res.json(result[0]);

        }

    );

});
module.exports = router;