const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/:patient_id", (req, res) => {

    const patient_id = req.params.patient_id;

    const sql = `
        SELECT
            appointment_date AS event_date,
            'Appointment' AS event_type,
            visit_context AS description
        FROM appointments
        WHERE patient_id = ?

        UNION ALL

        SELECT
            due_date AS event_date,
            'Follow-Up' AS event_type,
            reason AS description
        FROM followups
        WHERE patient_id = ?

        ORDER BY event_date DESC
    `;

    db.query(sql, [patient_id, patient_id], (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Error Fetching Timeline"
            });
        }

        res.json(results);
    });

});

module.exports = router;