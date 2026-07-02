const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/:doctorId", (req, res) => {

    const doctorId =
        req.params.doctorId;

    const sql = `
        SELECT *
        FROM doctor_schedule
        WHERE doctor_id = ?
        ORDER BY schedule_date
    `;

    db.query(
        sql,
        [doctorId],
        (err, results) => {

            if (err) {

                return res.status(500).json({
                    message:
                        "Error Fetching Schedule"
                });
            }

            res.json(results);
        }
    );

});
router.post("/", (req, res) => {

    const {

        doctor_id,
        schedule_date,

        morning_available,
        morning_start,
        morning_end,

        evening_available,
        evening_start,
        evening_end,
morning_capacity,
evening_capacity,
        reason

    } = req.body;
    const sql = `
   INSERT INTO doctor_schedule
(
    doctor_id,
    schedule_date,

    morning_available,
    morning_start,
    morning_end,
morning_capacity,
    evening_available,
    evening_start,
    evening_end,
evening_capacity,
    reason
)
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            doctor_id,
            schedule_date,
            morning_available,
            morning_start,
            morning_end,
            morning_capacity,
            evening_available,
            evening_start,
            evening_end,
            evening_capacity,
            reason
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Error Saving Schedule"
                });
            }

            res.json({
                message: "Schedule Saved"
            });

        }
    );
});
    router.get("/doctor/:doctor_id", (req, res) => {

        const doctor_id = req.params.doctor_id;

        const sql = `
    SELECT *
    FROM doctor_schedule
    WHERE doctor_id = ?
    ORDER BY schedule_date ASC
    `;

        db.query(sql, [doctor_id], (err, results) => {

            if (err) {
                return res.status(500).json({
                    message: "Error Fetching Schedule"
                });
            }

            res.json(results);

        });
    });
    module.exports = router;