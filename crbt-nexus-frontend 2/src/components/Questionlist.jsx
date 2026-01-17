const QuestionList = ({ questions }) => {
  return (
    <div>
      {questions.map((q, index) => (
        <div key={q.id} style={{ marginBottom: "20px" }}>
          <h3>Q{index + 1}. {q.question_text}</h3>
          <p>Chapter: {q.chapter_name_snapshot}</p>
          <p>Difficulty: {q.difficulty_snapshot}</p>
          <p>Type: {q.question_type}</p>
          <p>Case Based: {q.is_case_based ? "Yes" : "No"}</p>
        </div>
      ))}
    </div>
  );
};

export default QuestionList;
