const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", (req, res) => {

    const sql =
    "SELECT * FROM clinic_settings LIMIT 1";

    db.query(
        sql,
        (err, result) => {

            if(err){
                return res.status(500).json({
                    message:
                    "Database Error"
                });
            }

            res.json(result[0]);
        }
    );
});
router.put("/", (req, res) => {

    const {

        clinic_name,
        phone,
        address,

        morning_enabled,
        morning_start,
        morning_end,

        evening_enabled,
        evening_start,
        evening_end

    } = req.body;

    const sql = `
    UPDATE clinic_settings
SET
clinic_name = ?,
phone = ?,
address = ?,

monday = ?,
tuesday = ?,
wednesday = ?,
thursday = ?,
friday = ?,
saturday = ?,
sunday = ?,

morning_enabled = ?,
morning_start = ?,
morning_end = ?,

evening_enabled = ?,
evening_start = ?,
evening_end = ?

WHERE setting_id = 1
    `;

    db.query(
        sql,
      [
req.body.clinic_name,
req.body.phone,
req.body.address,

req.body.monday,
req.body.tuesday,
req.body.wednesday,
req.body.thursday,
req.body.friday,
req.body.saturday,
req.body.sunday,

req.body.morning_enabled,
req.body.morning_start,
req.body.morning_end,

req.body.evening_enabled,
req.body.evening_start,
req.body.evening_end
],

        (err, result) => {

            if(err){

                return res.status(500).json({
                    message:
                    "Update Failed"
                });
            }

            res.json({
                message:
                "Settings Updated Successfully"
            });
        }
    );
});
module.exports = router;