import { subjectsData } from "../data/subjectsData";

const RELATED_ALIASES = {
  photosynthesis: ["leaf", "leaves", "sunlight", "chlorophyll", "oxygen", "co2", "carbon dioxide", "glucose"],
  "linear equations": ["solve for x", "variable", "algebra", "equation", "2x", "x +"],
  "thirukkural": ["kural", "valluvar", "thiruvalluvar", "athigaram", "couplets", "அதிகாரம்", "குறள்"],
  "parts of speech": ["noun", "verb", "adjective", "adverb", "pronoun", "grammar", "barked"],
  "indian freedom movement": ["freedom", "independence", "1947", "gandhi", "british", "revolt", "1857", "congress"]
};

const STOP_WORDS = new Set([
  "the", "is", "are", "was", "were", "what", "which", "who", "how", "many",
  "in", "of", "to", "a", "an", "for", "on", "do", "does", "did", "explain",
  "tell", "me", "about", "related", "question", "answer", "mcq",
  "என்ன", "எது", "எத்தனை", "சொல்லு"
]);

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP_WORDS.has(w));
}

function expandWithAliases(tokens, rawLower) {
  const expanded = new Set(tokens);
  for (const [topic, aliases] of Object.entries(RELATED_ALIASES)) {
    const hit =
      rawLower.includes(topic) ||
      aliases.some((alias) => rawLower.includes(alias) || tokens.includes(alias));
    if (hit) {
      expanded.add(topic);
      aliases.forEach((a) => expanded.add(a));
    }
  }
  return expanded;
}

export function findSubjectMatch(question, subjectId = "all") {
  const qLower = question.toLowerCase().trim();
  const baseTokens = tokenize(qLower);
  if (!baseTokens.length) return null;

  const qExpanded = expandWithAliases(baseTokens, qLower);
  const pool =
    subjectId === "all"
      ? subjectsData
      : subjectsData.filter((s) => s.id === subjectId);

  let bestMcq = null;
  let bestLesson = null;

  for (const sub of pool) {
    for (const lesson of sub.lessons || []) {
      const lessonBlob = [
        lesson.title,
        ...(lesson.flowchart || []),
        lesson.notes || "",
        ...(lesson.examples || [])
      ]
        .join(" ")
        .toLowerCase();

      let lessonScore = 0;
      for (const tok of qExpanded) {
        if (lessonBlob.includes(tok)) lessonScore += 2;
      }

      if (lessonScore >= 3 && (!bestLesson || lessonScore > bestLesson.score)) {
        bestLesson = {
          score: lessonScore,
          subject: sub.name,
          lessonTitle: lesson.title,
          flowchart: lesson.flowchart || [],
          notes: lesson.notes || "",
          examples: lesson.examples || [],
          mcqs: lesson.mcqs || []
        };
      }

      for (const mcq of lesson.mcqs || []) {
        const mcqBlob = `${mcq.question} ${(mcq.options || []).join(" ")} ${mcq.answer}`.toLowerCase();
        let mcqScore = 0;

        for (const tok of qExpanded) {
          if (mcqBlob.includes(tok)) mcqScore += 3;
        }
        if (qLower.includes(mcq.question.toLowerCase().slice(0, 15))) {
          mcqScore += 6;
        }

        if (mcqScore >= 4 && (!bestMcq || mcqScore > bestMcq.score)) {
          bestMcq = {
            score: mcqScore,
            subject: sub.name,
            lessonTitle: lesson.title,
            question: mcq.question,
            options: mcq.options || [],
            answer: mcq.answer
          };
        }
      }
    }
  }

  if (!bestMcq && !bestLesson) return null;

  return {
    mcq: bestMcq,
    lesson: bestLesson,
    relatedMcqs: bestLesson ? bestLesson.mcqs || [] : []
  };
}

export function formatSubjectAnswer(match) {
  const parts = [];

  if (match.mcq) {
    parts.push(
      `✅ MCQ (${match.mcq.subject} • ${match.mcq.lessonTitle})\n` +
        `Q: ${match.mcq.question}\n` +
        (match.mcq.options.length ? `Options: ${match.mcq.options.join(" | ")}\n` : "") +
        `Correct Answer: ${match.mcq.answer}`
    );
  }

  if (match.lesson) {
    parts.push(
      `📘 Notes (${match.lesson.subject} • ${match.lesson.lessonTitle})\n` +
        `${match.lesson.notes}` +
        (match.lesson.examples.length ? `\nExample: ${match.lesson.examples[0]}` : "")
    );
  }

  if (match.relatedMcqs.length) {
    const lines = match.relatedMcqs.map(
      (m, i) => `${i + 1}. ${m.question} → Answer: ${m.answer}`
    );
    parts.push(`📝 Related Questions:\n${lines.join("\n")}`);
  }

  return parts.join("\n\n");
}