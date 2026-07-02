const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", (req, res) => {

    const sql = "SELECT * FROM doctors";

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Error Fetching Doctors"
            });
        }

        res.json(results);

    });

});
router.get("/count/all", (req, res) => {

    const sql =
        "SELECT COUNT(*) AS total FROM doctors";

    db.query(sql, (err, results) => {

        if (err) {

            return res.status(500).json({
                message: "Error Counting Doctors"
            });

        }

        res.json(results[0]);

    });

});
/*
-----------------------------------
Register Doctor
-----------------------------------
*/

router.post(

    "/register",

    (req,res,next)=>{

        req.upload.single("photo")(req,res,function(err){

            if(err){

                return res.status(500).json({

                    message:"Image Upload Failed"

                });

            }

            next();

        });

    },

    (req,res)=>{

    const {

        doctor_name,
        gender,
        qualification,
        specialty,
        registration_number,
        experience,
        consultation_fee,
        mobile,
        email,
        address,
        status

    } = req.body;
    const photo =

req.file ?

req.file.filename :

null;

    db.query(

        "SELECT * FROM doctors WHERE mobile=?",

        [mobile],

        (err, existing) => {

            if(err){

                return res.status(500).json({
                    message:"Database Error"
                });

            }

            if(existing.length>0){

                return res.json({
                    message:"Mobile Number Already Registered"
                });

            }

            db.query(

                "SELECT COUNT(*) AS total FROM doctors",

                (err,countResult)=>{

                    const nextNumber =
                    countResult[0].total + 1;

                    const doctorId =
                    "D" +
                    String(nextNumber).padStart(3,"0");

                    db.query(

                        `INSERT INTO doctors(

                        doctor_id,
                        doctor_name,
                        gender,
                        qualification,
                        specialty,
                        registration_number,
                        experience,
                        consultation_fee,
                        mobile,
                        email,
                        address,
                        status,
                        photo

                        )

                        VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)`,

                        [

                            doctorId,
                            doctor_name,
                            gender,
                            qualification,
                            specialty,
                            registration_number,
                            experience,
                            consultation_fee,
                            mobile,
                            email,
                            address,
                            status,
                            photo

                        ],

                       (err)=>{

    if(err){

        console.log(err);

        return res.status(500).json({
            message:"Error Saving Doctor"
        });

    }

    res.json({
        message:"Doctor Registered Successfully"
    });

}

                    );

                }

            );

        }

    );

});
/*
-----------------------------------
Search Doctor
-----------------------------------
*/

router.get("/search/:keyword",(req,res)=>{

    const keyword =
    `%${req.params.keyword}%`;

    db.query(

        `SELECT *

        FROM doctors

        WHERE doctor_name LIKE ?

        OR specialty LIKE ?

        OR mobile LIKE ?`,

        [

            keyword,
            keyword,
            keyword

        ],

        (err,results)=>{

            if(err){

                return res.status(500).json({
                    message:"Database Error"
                });

            }

            if(results.length===0){

                return res.json({
                    message:"No Doctor Found"
                });

            }

            res.json(results);

        }

    );

});
/*
-----------------------------------
Doctor Profile
-----------------------------------
*/
/*
-----------------------------------
Doctor Statistics
-----------------------------------
*/

router.get("/:doctor_id/statistics",(req,res)=>{

    res.json({

        todayAppointments:0,

        todayPatients:0,

        totalPatients:0,

        monthlyRevenue:0

    });

});
/*
-----------------------------------
Upcoming Appointments
-----------------------------------
*/

router.get("/:doctor_id/upcoming",(req,res)=>{

    res.json([

        {

            appointment_time:"09:00 AM",

            patient_name:"Ravi Kumar"

        },

        {

            appointment_time:"09:20 AM",

            patient_name:"Lakshmi"

        },

        {

            appointment_time:"09:40 AM",

            patient_name:"Arjun"

        }

    ]);

});
/*
-----------------------------------
Recent Consultations
-----------------------------------
*/

router.get("/:doctor_id/recent-consultations",(req,res)=>{

    res.json([

        {

            patient_name:"Ravi Kumar",

            date:"02 Jul 2026"

        },

        {

            patient_name:"Lakshmi Devi",

            date:"01 Jul 2026"

        },

        {

            patient_name:"Suresh Kumar",

            date:"30 Jun 2026"

        }

    ]);

});
/*
-----------------------------------
Update Doctor
-----------------------------------
*/

router.put("/:doctor_id",(req,res)=>{

    const {

        doctor_name,
        gender,
        qualification,
        specialty,
        registration_number,
        experience,
        consultation_fee,
        mobile,
        email,
        address,
        status

    } = req.body;

    db.query(

        `UPDATE doctors

        SET

        doctor_name=?,
        gender=?,
        qualification=?,
        specialty=?,
        registration_number=?,
        experience=?,
        consultation_fee=?,
        mobile=?,
        email=?,
        address=?,
        status=?

        WHERE doctor_id=?`,

        [

            doctor_name,
            gender,
            qualification,
            specialty,
            registration_number,
            experience,
            consultation_fee,
            mobile,
            email,
            address,
            status,

            req.params.doctor_id

        ],

        (err)=>{

            if(err){

                console.log(err);

                return res.status(500).json({

                    message:"Update Failed"

                });

            }

            res.json({

                message:"Doctor Updated Successfully"

            });

        }

    );

});
router.get("/:doctor_id",(req,res)=>{

    db.query(

        "SELECT * FROM doctors WHERE doctor_id=?",

        [req.params.doctor_id],

        (err,results)=>{

            if(err){

                return res.status(500).json({
                    message:"Database Error"
                });

            }

            res.json(results[0]);

        }

    );

});
module.exports = router;