const express = require("express");
const router = express.Router();
const db = require("../db");

/*
-----------------------------------
Register New Patient
-----------------------------------
*/
router.post("/register", (req, res) => {

    const {

        full_name,
        mobile,
        age,
        gender,
        address,
        blood_group,
        allergies,
        remarks

    } = req.body;

    // Check duplicate mobile

    db.query(

        "SELECT * FROM patients WHERE mobile = ?",

        [mobile],

        (err, existing) => {

            if (err) {

                console.log(err);

                return res.status(500).json({
                    message: "Database Error"
                });

            }

            if (existing.length > 0) {

                return res.json({
                    message: "Mobile Number Already Registered"
                });

            }

            // Generate Patient ID

            db.query(

                "SELECT COUNT(*) AS total FROM patients",

                (err, countResult) => {

                    if (err) {

                        console.log(err);

                        return res.status(500).json({
                            message: "Database Error"
                        });

                    }

                    const nextNumber =
                    countResult[0].total + 1;

                    const patientId =
                    "P" +
                    String(nextNumber).padStart(3, "0");

                    db.query(

                        `INSERT INTO patients
                        (
                            patient_id,
                            full_name,
                            mobile,
                            age,
                            gender,
                            address,
                            blood_group,
                            allergies,
                            remarks
                        )

                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`

                        ,

                        [

                            patientId,
                            full_name,
                            mobile,
                            age,
                            gender,
                            address,
                            blood_group,
                            allergies,
                            remarks

                        ],

                        (err) => {

                            if (err) {

                                console.log(err);

                                return res.status(500).json({
                                    message: "Error Saving Patient"
                                });

                            }

                            res.json({

                                message:
                                "Patient Registered Successfully"

                            });

                        }

                    );

                }

            );

        }

    );

});
router.get("/search/:keyword", (req, res) => {

    const keyword = `%${req.params.keyword}%`;

    db.query(

        `SELECT *
         FROM patients
         WHERE patient_id LIKE ?
         OR mobile LIKE ?
         OR full_name LIKE ?`,

        [

            keyword,
            keyword,
            keyword

        ],

        (err, results) => {

            if (err) {

                console.log(err);

                return res.status(500).json({
                    message: "Database Error"
                });

            }

            if (results.length === 0) {

                return res.json({
                    message: "No Patient Found"
                });

            }

            res.json(results);

        }

    );

});
/*
-----------------------------------
Get Patient by ID
-----------------------------------
*/

router.get("/:patient_id", (req, res) => {

    db.query(

        "SELECT * FROM patients WHERE patient_id=?",

        [req.params.patient_id],

        (err, results) => {

            if (err) {

                console.log(err);

                return res.status(500).json({
                    message: "Database Error"
                });

            }

            res.json(results[0]);

        }

    );

});

module.exports = router;