const express = require("express");
const router = express.Router();
const db = require("../db");

/*
-----------------------------------
Dashboard Counts
-----------------------------------
*/

router.get("/counts", (req, res) => {

    const data = {};

    db.query(
        "SELECT COUNT(*) total FROM patients",
        (err, patients) => {

            data.patients = patients[0].total;

            db.query(
                "SELECT COUNT(*) total FROM doctors",
                (err, doctors) => {

                    data.doctors = doctors[0].total;

                    db.query(
                        "SELECT COUNT(*) total FROM appointments",
                        (err, appointments) => {

                            data.appointments =
                                appointments[0].total;

                            db.query(
                                "SELECT COUNT(*) total FROM followups",
                                (err, followups) => {

                                    data.followups =
                                        followups[0].total;

                                    db.query(

                                        `SELECT COUNT(*) total
                                         FROM appointments
                                         WHERE DATE(appointment_date)=CURDATE()`,

                                        (err, todayAppointments) => {

                                            data.todayAppointments =
                                                todayAppointments[0].total;

                                            db.query(

                                                `SELECT COUNT(DISTINCT patient_id) total
                                                 FROM appointments
                                                 WHERE DATE(appointment_date)=CURDATE()`,

                                                (err, todayPatients) => {

                                                    data.todayPatients =
                                                        todayPatients[0].total;

                                                    db.query(

                                                        `SELECT COUNT(*) total
                                                         FROM consultations
                                                         WHERE DATE(created_at)=CURDATE()`,

                                                        (err, consultations) => {

                                                            data.todayConsultations =
                                                                consultations[0].total;

                                                            db.query(

                                                                `SELECT IFNULL(SUM(total_amount),0) total
                                                                 FROM bills
                                                                 WHERE DATE(created_at)=CURDATE()`,

                                                                (err, revenue) => {

                                                                    data.todayRevenue =
                                                                        revenue[0].total;

                                                                    res.json(data);

                                                                }

                                                            );

                                                        }

                                                    );

                                                }

                                            );

                                        }

                                    );

                                }

                            );

                        }

                    );

                }

            );

        }

    );

});

module.exports = router;