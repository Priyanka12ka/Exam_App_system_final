import { useEffect, useState } from "react";
import { getAllResults } from "../../../api/StudentApi/GenerateResult";

export default function StudentResults() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchResults() {
      try {
        const data = await getAllResults();
        setResults(data);
      } catch (err) {
        console.error("Error fetching results:", err);
        alert("Failed to load results");
      } finally {
        setLoading(false);
      }
    }
    fetchResults();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "60vh" }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "60vh" }}>
        <div className="card shadow-sm p-4 text-center" style={{ maxWidth: "400px", width: "100%" }}>
          <h5 className="mb-0" style={{ color: "#555" }}>No previous exam results found.</h5>
        </div>
      </div>
    );
  }

  const getStatusBadge = (status) => {
    const normalized = status.toLowerCase();
    if (normalized === "pass") return <span className="badge bg-success">Pass</span>;
    if (normalized === "fail") return <span className="badge bg-danger">Fail</span>;
    return <span className="badge bg-secondary">{status}</span>;
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Your Exam Results</h2>
      <div className="row g-4 justify-content-center">
        {results.map((r) => (
          <div className="col-md-6 col-lg-4" key={r.result_id}>
            <div className="card shadow-sm h-100 border-0 rounded-3">
              <div className="card-body">
                <h5 className="card-title text-primary mb-2">{r.exam_name}</h5>
                <h6 className="card-subtitle mb-3 text-muted">{r.subject_name}</h6>

                <div className="mb-2"><strong>Score:</strong> {r.correct_answers*2} / {r.total_marks}</div>
                <div className="mb-2"><strong>Percentage:</strong> {r.percentage}%</div>
                
                <div className="mb-3">
                  <strong>Status:</strong> {getStatusBadge(r.status)}
                </div>

                <div className="progress" style={{ height: "8px" }}>
                  <div 
                    className={`progress-bar ${r.percentage >= 50 ? "bg-success" : "bg-danger"}`} 
                    role="progressbar"
                    style={{ width: `${r.percentage}%` }}
                    aria-valuenow={r.percentage}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  />
                </div>
              </div>
              <div className="card-footer bg-transparent border-0 text-end">
                <small className="text-muted">Result ID: {r.result_id}</small>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
