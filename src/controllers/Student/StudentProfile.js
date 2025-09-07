const studentprofilemodel = require("../../models/StudentModel/StudentProfile.js");

exports.viewprofile = async (req, res) => {
    try {
        const studentId = req.user.stud_id; // <- read from token
        const response = await studentprofilemodel.viewstudentprofile(studentId);

        if ("result" in response) {
            res.status(200).json({ msg: response.result });
        } else {
            res.status(404).json({ msg: response.err });
        }
    } catch (err) {
        console.error("Error in viewprofile:", err);
        res.status(500).json({ msg: "Internal Server Error" });
    }
};

exports.updatestudentprofile = async (req, res) => {
    try {
        const studentId = req.user.stud_id; // <- read from token
        const { username, email, contact, password } = req.body;
        const response = await studentprofilemodel.updatestudentprofile(
            studentId,
            username,
            email,
            contact,
            password
        );

        if ("result" in response) {
            res.status(200).json({ msg: response.result });
        } else {
            res.status(400).json({ msg: response.err });
        }
    } catch (err) {
        console.error("Error in updatestudentprofile:", err);
        res.status(500).json({ msg: "Internal Server Error" });
    }
};
