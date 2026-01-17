export default function QuestionMeta({ question }) {
  return (
    <div className="text-sm text-gray-600 flex gap-4 flex-wrap">
      <span>Chapter: {question.chapter_name_snapshot}</span>
      <span>Difficulty: {question.difficulty_snapshot}</span>
      <span>Category: {question.category_snapshot}</span>
      <span>Type: {question.question_type}</span>
      <span>
        Case Based: {question.is_case_based ? "Yes" : "No"}
      </span>
    </div>
  );
}
