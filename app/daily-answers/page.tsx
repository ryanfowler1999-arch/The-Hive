import { redirect } from "next/navigation";

// Daily answers are never published ahead of play; this route explains the
// archive instead of spoiling today's board.
export default function DailyAnswers() {
  redirect("/archive-info");
}
