import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  generateInterviewQuestions,
  evaluateAnswer,
} from "../api/aiApi";

const InterviewAI = () => {
  const { jobId } = useParams();

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState({});
  const [loading, setLoading] = useState(false);
  const [loadingIndex, setLoadingIndex] = useState(null);

  const scores = Object.values(results).map((r) => Number(r.score || 0));
  const totalScore = scores.reduce((sum, score) => sum + score, 0);
  const averageScore = scores.length ? Math.round(totalScore / scores.length) : 0;

  const readiness =
    averageScore >= 8
      ? "Excellent"
      : averageScore >= 6
      ? "Good"
      : averageScore >= 4
      ? "Needs Practice"
      : "Not Ready";

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      const res = await generateInterviewQuestions(jobId);
      setQuestions(res.data.questions || []);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to load questions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (jobId) fetchQuestions();
  }, [jobId]);

  const handleChange = (index, value) => {
    setAnswers({ ...answers, [index]: value });
  };

  const handleEvaluate = async (question, index) => {
    if (!answers[index]) {
      alert("Please write your answer first");
      return;
    }

    try {
      setLoadingIndex(index);

      const res = await evaluateAnswer({
        question: question.question,
        answer: answers[index],
      });

      setResults({ ...results, [index]: res.data.result });
    } catch (error) {
      alert(error.response?.data?.message || "Evaluation failed");
    } finally {
      setLoadingIndex(null);
    }
  };

  return (
    <div style={{ background: "#f8fafc", minHeight: "100vh", padding: "50px" }}>
      <div style={{ maxWidth: "950px", margin: "0 auto" }}>
        <h1 style={{ fontSize: "42px", fontWeight: "900" }}>
          AI Interview Practice
        </h1>

        <p style={{ color: "#666", marginTop: "8px", marginBottom: "30px" }}>
          Answer technical questions and get AI feedback.
        </p>

        {scores.length > 0 && (
          <div style={summaryStyle}>
            <h2 style={{ fontSize: "26px", fontWeight: "900" }}>
              Overall Interview Score
            </h2>

            <p>
              <strong>Average Score:</strong> {averageScore}/10
            </p>

            <p>
              <strong>Questions Evaluated:</strong> {scores.length}/
              {questions.length}
            </p>

            <p>
              <strong>Readiness Level:</strong> {readiness}
            </p>
          </div>
        )}

        {loading ? (
          <p>Loading questions...</p>
        ) : (
          questions.map((q, index) => (
            <div key={index} style={cardStyle}>
              <h3>
                Q{index + 1}. {q.question}
              </h3>

              <textarea
                placeholder="Write your answer here..."
                value={answers[index] || ""}
                onChange={(e) => handleChange(index, e.target.value)}
                style={textareaStyle}
              />

              <button
                onClick={() => handleEvaluate(q, index)}
                disabled={loadingIndex === index}
                style={buttonStyle}
              >
                {loadingIndex === index ? "Evaluating..." : "Submit Answer"}
              </button>

              {results[index] && (
                <div style={resultStyle}>
                  <p>
                    <strong>Score:</strong> {results[index].score}/10
                  </p>
                  <p>
                    <strong>Feedback:</strong> {results[index].feedback}
                  </p>
                  <p>
                    <strong>Improve:</strong> {results[index].improvement}
                  </p>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const summaryStyle = {
  background: "#e0f2fe",
  padding: "22px",
  borderRadius: "18px",
  border: "1px solid #7dd3fc",
  marginBottom: "24px",
};

const cardStyle = {
  background: "white",
  padding: "24px",
  borderRadius: "18px",
  boxShadow: "0 12px 35px rgba(0,0,0,0.06)",
  marginBottom: "20px",
};

const textareaStyle = {
  width: "100%",
  minHeight: "120px",
  marginTop: "12px",
  padding: "14px",
  borderRadius: "12px",
  border: "1px solid #ddd",
};

const buttonStyle = {
  marginTop: "14px",
  background: "#20c997",
  color: "white",
  padding: "12px 24px",
  borderRadius: "12px",
  border: "none",
  fontWeight: "800",
  cursor: "pointer",
};

const resultStyle = {
  marginTop: "18px",
  background: "#ecfdf5",
  padding: "18px",
  borderRadius: "14px",
  border: "1px solid #bbf7d0",
};

export default InterviewAI;