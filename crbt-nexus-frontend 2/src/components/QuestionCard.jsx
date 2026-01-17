import QuestionMeta from "./QuestionMeta";

export default function QuestionCard({ question, index }) {
  return (
    <div className="bg-white p-4 rounded shadow space-y-3">
      <h3 className="font-medium">
        Q{index + 1}. {question.question_text}
      </h3>

      <QuestionMeta question={question} />
    </div>
  );
}
