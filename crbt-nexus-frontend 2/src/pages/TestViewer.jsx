import { useEffect, useState } from "react";

export default function TestViewer() {
  const [test, setTest] = useState(null);
  const [responses, setResponses] = useState({});
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/tests/1/")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load test");
        return res.json();
      })
      .then((data) => setTest(data))
      .catch((err) => setError(err.message));
  }, []);

  const handleChange = (qid, value) => {
    setResponses((prev) => ({ ...prev, [qid]: value }));
  };

  const handleSubmit = () => {
    console.log("Submitted:", responses);
    alert("Test submitted (check console)");
  };

  const handleReset = () => {
    setResponses({});
  };

  if (error) return <h2 style={{ color: "red" }}>{error}</h2>;
  if (!test) return <h2>Loading test...</h2>;

  return (
    <div style={{ padding: 30 }}>
      {/* HEADER */}
      <h1>CRBT – Cummulative Revision Based Test</h1>

      {/* FILTERS */}
      <div
        style={{
          border: "1px solid #ccc",
          padding: 15,
          marginBottom: 30,
        }}
      >
        <h3>Subjects & Chapters</h3>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <select>
            <option>OR</option>
            <option>AND</option>
          </select>

          {/* Theory / Practical */}
          <select>
            <option>Theory</option>
            <option>Practical</option>
          </select>

          {/* Category */}
          <select>
            <option>A</option>
            <option>B</option>
            <option>C</option>
          </select>

          {/* Case */}
          <select>
            <option>Case</option>
            <option>Non Case</option>
          </select>

          {/* Question Type */}
          <select>
            <option>MCQ</option>
            <option>FIB</option>
            <option>Match the Pair</option>
            <option>Short Answer</option>
          </select>
        </div>
      </div>

      {/* QUESTIONS */}
      <h2>Question Responses</h2>

      {test.questions.map((q, index) => {
        // SAFE FALLBACK DATA (FOR DEMO)
        const chapter = q.chapter_name || `Chapter ${(index % 5) + 1}`;
        const difficulty = q.difficulty || ["Easy", "Medium", "Hard"][index % 3];
        const category = q.category || ["A", "B", "C"][index % 3];
        const type =
          q.question_type ||
          ["MCQ", "FIB", "Match the Pair", "Short Answer"][index % 4];

        return (
          <div
            key={q.id}
            style={{
              padding: "15px 0",
              borderBottom: "1px solid #ddd",
            }}
          >
            <p>
              <strong>Question {index + 1}:</strong> {q.text}
            </p>

            <p style={{ color: "#444", fontSize: 14 }}>
              <strong>Chapter:</strong> {chapter} |{" "}
              <strong>Difficulty:</strong> {difficulty} |{" "}
              <strong>Category:</strong> {category} |{" "}
              <strong>Type:</strong> {type}
            </p>

            <div style={{ marginTop: 8 }}>
              <label>
                <input
                  type="radio"
                  name={`q-${q.id}`}
                  checked={responses[q.id] === "unattempted"}
                  onChange={() => handleChange(q.id, "unattempted")}
                />
                Unattempted
              </label>

              <label style={{ marginLeft: 15 }}>
                <input
                  type="radio"
                  name={`q-${q.id}`}
                  checked={responses[q.id] === "incorrect"}
                  onChange={() => handleChange(q.id, "incorrect")}
                />
                Incorrect
              </label>

              <label style={{ marginLeft: 15 }}>
                <input
                  type="radio"
                  name={`q-${q.id}`}
                  checked={responses[q.id] === "correct"}
                  onChange={() => handleChange(q.id, "correct")}
                />
                Correct
              </label>
            </div>
          </div>
        );
      })}

      {/* ACTION BUTTONS */}
      <div style={{ marginTop: 25 }}>
        <button
          onClick={handleSubmit}
          style={{
            backgroundColor: "green",
            color: "white",
            padding: "10px 25px",
            marginRight: 10,
            border: "none",
          }}
        >
          Submit
        </button>

        <button
          onClick={handleReset}
          style={{
            padding: "10px 25px",
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
