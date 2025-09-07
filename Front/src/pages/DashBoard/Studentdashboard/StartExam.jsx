import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { startExam, getQuestionFromSet, saveAnswer } from "../../../api/StudentApi/StartExam";
import { jwtDecode } from "jwt-decode";

const getStudentIdFromToken = () => {
  const token = localStorage.getItem("studentToken");
  if (!token) return null;
  try {
    const decoded = jwtDecode(token);
    return decoded.stud_id;
  } catch {
    return null;
  }
};

export default function ExamPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const schedule_id = state?.schedule_id || localStorage.getItem("exam_schedule_id");
  const examTitle = state?.exam_name || "Your Exam";  
  const stud_id = getStudentIdFromToken(); 
  const durationMinutes = state?.durationMinutes || Number(localStorage.getItem("exam_durationMinutes")) || 30;

  const [resultId, setResultId] = useState(null);
  const [setID, setSetID] = useState(null);
  const [index, setIndex] = useState(0);
  const [question, setQuestion] = useState(null);
  const [selectedOption, setSelectedOption] = useState("");
  const [timeLeft, setTimeLeft] = useState(durationMinutes * 60);
  const [examFinished, setExamFinished] = useState(false);
  const [loadingQuestion, setLoadingQuestion] = useState(false);
  const [isLastQuestion, setIsLastQuestion] = useState(false);

  useEffect(() => {
    if (!schedule_id || !stud_id) {
      alert("Invalid login or exam data.");
      navigate("/student-dashboard");
      return;
    }
    async function init() {
      try {
        const res = await startExam(schedule_id, stud_id);
        const { result_id, setID } = res;
        setResultId(result_id);
        localStorage.setItem("lastResultId", res.result_id);
        setSetID(setID);
        await loadQuestion(setID, 0);
      } catch (err) {
        console.error("Error starting exam:", err);
        alert("Cannot start exam. Please check your login or schedule.");
        navigate("/student-dashboard");
      }
    }
    init();
  }, [schedule_id, stud_id, navigate]);

  useEffect(() => {
    if (examFinished) return;
    if (timeLeft <= 0) {
      alert("Time is up! Please click Submit Exam to finish.");
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, examFinished]);

  async function loadQuestion(setID, idx) {
    setLoadingQuestion(true);
    try {
      const res = await getQuestionFromSet(setID, idx);
      if (!res || !res.question) {
        setExamFinished(true);
        setQuestion(null);
      } else {
        setQuestion(res.question);
        setSelectedOption("");
       
        const nextRes = await getQuestionFromSet(setID, idx + 1);
        setIsLastQuestion(!nextRes || !nextRes.question);
      }
    } catch (err) {
      console.error("Error loading question:", err);
      setQuestion(null);
    } finally {
      setLoadingQuestion(false);
    }
  }

  async function saveCurrentAnswer() {
    if (!selectedOption || !question) return true;
    try {
      await saveAnswer(resultId, question.question_id, selectedOption);
      return true;
    } catch (err) {
      console.error("Error saving answer:", err);
      alert("Failed to save answer. Please check your network.");
      return false;
    }
  }

  async function handleNext() {
    const success = await saveCurrentAnswer();
    if (!success) return;
    const newIndex = index + 1;
    setIndex(newIndex);
    await loadQuestion(setID, newIndex);
  }

  async function handlePrevious() {
    if (index === 0) return;
    const newIndex = index - 1;
    setIndex(newIndex);
    await loadQuestion(setID, newIndex);
  }

  async function handleSubmitExam() {
    const success = await saveCurrentAnswer();
    if (!success) return;
    setExamFinished(true);
    setQuestion(null);
    alert("Exam finished! Answers saved.");
    navigate(`/generate-result/${stud_id}/${schedule_id}`);
  }

  function formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  }

  if (!schedule_id || !stud_id) {
    return <div className="text-center text-red-600 p-6">Invalid exam data. Go back to schedule.</div>;
  }

  return (
    <div className="container mt-4">
      {/* Exam Name + Timer */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="text-primary">{examTitle}</h2>
        <span className="badge bg-primary fs-5">{formatTime(timeLeft)}</span>
      </div>

      {loadingQuestion ? (
        <div className="text-center mt-4">Loading question...</div>
      ) : question && !examFinished ? (
        <>
          {/* Show instructions only on first question */}
          {index === 0 && (
            <div className="alert alert-info">
              <h5>Exam Instructions</h5>
              <ul className="mb-0">
                <li>Read each question carefully before answering.</li>
                <li>You cannot skip questions — answer before moving on.</li>
                <li>Time remaining is shown at the top right.</li>
                <li>Click "Submit Exam" when you're done or time will auto-submit.</li>
              </ul>
            </div>
          )}

          <div className="mb-2 text-center">
            {isLastQuestion && (
              <span className="badge bg-warning text-dark fs-6 p-2">
                This is your last question!
              </span>
            )}
          </div>

          <div className="card mb-3">
            <div className="card-body">
              <h5 className="card-title">{question.question_text}</h5>
              <div className="list-group">
                {["option1", "option2", "option3", "option4"].map((opt, i) => (
                  <label key={i} className="list-group-item list-group-item-action">
                    <input
                      type="radio"
                      name="answer"
                      value={question[opt]}
                      checked={selectedOption === question[opt]}
                      onChange={() => setSelectedOption(question[opt])}
                      className="form-check-input me-2"
                    />
                    {question[opt]}
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="d-flex justify-content-between">
            <button className="btn btn-secondary" onClick={handlePrevious} disabled={index === 0}>
              Previous
            </button>
            <div>
              <button className="btn btn-success me-2" onClick={handleNext}>
                Next
              </button>
              <button className="btn btn-primary" onClick={handleSubmitExam}>
                Submit Exam
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="alert alert-success text-center">Exam Completed!</div>
      )}
    </div>
  );
}
