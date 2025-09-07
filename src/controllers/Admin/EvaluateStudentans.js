const ExamModel = require("../../models/AdminModel/EvaluateStudentansmodel");
const db = require("../../../db");

exports.startExam = async (req, res) => {
  const { schedule_id, stud_id } = req.body;
  try {
    const response = await ExamModel.startExam(schedule_id, stud_id);
    if ("result" in response) {

      res.status(200).json({ data: response.result });
    } else {
      const msg = response.err || "Unknown error";

      res.status(msg === "unauthorized exam access" ? 403 : 400).json({ msg });
    }
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};


exports.getExamQuestions = async (req, res) => {
  const { set_id, index } = req.params;
  try {
    const question = await ExamModel.fetchQuestionByIndex(set_id, index);
    if (!question) {

      return res.status(404).json({ msg: "Question not found." });
    }
    res.json({ data: { question } });
  } catch (err) {
    res.status(500).json({ msg: "Server error while fetching exam question." });
  }
};

exports.saveAnswer = async (req, res) => {
  const { result_id, question_id, student_answer } = req.body;
  try {
    const response = await ExamModel.saveStudentAnswer(result_id, question_id, student_answer);
    if ("result" in response) {
      res.status(200).json({ data: response.result });
    } else {
      const msg = response.err || "Unknown error";
      console.warn("saveAnswer failed:", msg);
      res.status(msg === "question not found" ? 404 : 400).json({ msg });
    }
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

exports.getAllResultsForStudent = (req, res) => {
  const { stud_id } = req.params;

  const query = `
    SELECT
      r.result_id,
      e.exam_id,
      s.username AS student_name,
      e.title AS exam_name,
      sub.name AS subject_name,
      COUNT(a.isCorrect) AS correct_answers,
      e.total_marks,
      ROUND((COUNT(a.isCorrect) / e.total_marks) * 100, 2) AS percentage,
      CASE
        WHEN (COUNT(a.isCorrect) / e.total_marks) * 100 >= 40 THEN 'Pass'
        ELSE 'Fail'
      END AS status
    FROM results r
    JOIN students s ON r.stud_id = s.stud_id
    JOIN exams e ON r.exam_id = e.exam_id
    JOIN subjects sub ON e.subject_id = sub.subject_id
    LEFT JOIN studentanswerentries a ON a.result_id = r.result_id AND a.isCorrect = 1
    WHERE r.stud_id = ?
    GROUP BY r.result_id, e.exam_id, s.username, e.title, sub.name, e.total_marks
  `;

  db.query(query, [stud_id], (err, rows) => {
    if (err) {
      console.error("DB Error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    if (rows.length === 0) {
      return res.status(404).json({ error: "No results found" });
    }
    res.json(rows);
  });
};
