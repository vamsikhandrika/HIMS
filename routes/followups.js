const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/", (req, res) => {

    const {
        followup_id,
        patient_id,
        doctor_id,
        due_date,
        reason,
        priority,
        status
    } = req.body;

    const sql = `
        INSERT INTO followups
        (
            followup_id,
            patient_id,
            doctor_id,
            due_date,
            reason,
            priority,
            status
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            followup_id,
            patient_id,
            doctor_id,
            due_date,
            reason,
            priority,
            status
        ],
        (err, result) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    message: "Error Creating Follow-Up"
                });
            }

            res.json({
                message: "Follow-Up Created Successfully"
            });
        }
    );
});
router.get("/", (req, res) => {

    const sql = "SELECT * FROM followups";

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Error Fetching Follow-Ups"
            });
        }

        res.json(results);
    });
});
router.get("/count/overdue", (req, res) => {

    const sql = `
        SELECT COUNT(*) AS total
        FROM followups
        WHERE due_date < CURDATE()
        AND status != 'Completed'
    `;

    db.query(sql, (err, results) => {

        if (err) {

            return res.status(500).json({
                message: "Error Counting Overdue Follow-Ups"
            });

        }

        res.json(results[0]);

    });

});
router.get("/overdue", (req, res) => {

    const sql = `
        SELECT *
        FROM followups
        WHERE due_date < CURDATE()
        AND status != 'Completed'
    `;

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Error Fetching Overdue Follow-Ups"
            });
        }

        res.json(results);
    });
});
router.get("/patient/:patient_id", (req, res) => {

    const patient_id = req.params.patient_id;

    const sql = `
        SELECT *
        FROM followups
        WHERE patient_id = ?
        ORDER BY due_date DESC
    `;

    db.query(sql, [patient_id], (err, results) => {

        if (err) {

            return res.status(500).json({
                message: "Error Fetching Follow-Ups"
            });

        }

        res.json(results);

    });

});
router.get("/today", (req, res) => {

    const sql = `
        SELECT *
        FROM followups
        WHERE due_date = CURDATE()
        ORDER BY due_date ASC
    `;

    db.query(sql, (err, results) => {

        if (err) {

            return res.status(500).json({
                message: "Error Fetching Today's Follow-Ups"
            });

        }

        res.json(results);

    });

});
router.put(
    "/status/:followup_id",
    (req, res) => {

        const followup_id =
            req.params.followup_id;

        const { status } =
            req.body;

        const sql = `
        UPDATE followups
        SET status = ?
        WHERE followup_id = ?
        `;

        db.query(
            sql,
            [
                status,
                followup_id
            ],
            (err, result) => {

                if (err) {

                    return res.status(500).json({
                        message:
                        "Error Updating Follow-Up"
                    });

                }

                res.json({
                    message:
                    "Follow-Up Updated Successfully"
                });

            }
        );

    }
);
router.get("/count/upcoming", (req, res) => {

    const sql = `
        SELECT COUNT(*) AS total
        FROM followups
        WHERE due_date >= CURDATE()
        AND status = 'Pending'
    `;

    db.query(sql, (err, results) => {

        if (err) {

            return res.status(500).json({
                message: "Error Counting Upcoming Follow-Ups"
            });

        }

        res.json(results[0]);

    });

});
module.exports = router;