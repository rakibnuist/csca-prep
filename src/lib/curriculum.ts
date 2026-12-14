import { subjects as seedSubjects, topics as seedTopics } from "../../prisma/seed-data/syllabus";
import { mathQuestions } from "../../prisma/seed-data/questions/math";
import { physicsQuestions } from "../../prisma/seed-data/questions/physics";
import { chemistryQuestions } from "../../prisma/seed-data/questions/chemistry";
import { chineseHumanitiesQuestions } from "../../prisma/seed-data/questions/chinese-humanities";
import { chineseHumanitiesExtraQuestions } from "../../prisma/seed-data/questions/chinese-humanities-extra";
import { chineseStemQuestions } from "../../prisma/seed-data/questions/chinese-stem";
import { chineseStemExtraQuestions } from "../../prisma/seed-data/questions/chinese-stem-extra";
import type { SeedSubject, SeedTopic } from "../../prisma/seed-data/types";

/**
 * Static view of the curriculum.
 *
 * Marketing pages read from here instead of the database: the syllabus cannot
 * change without a deploy anyway, and static rendering keeps the SEO pages fast
 * and available even during a database incident.
 */
export const SUBJECT_SEEDS: SeedSubject[] = seedSubjects;
export const TOPIC_SEEDS: SeedTopic[] = seedTopics;

const BANK_SIZES: Record<string, number> = {
  MATH: mathQuestions.length,
  PHYS: physicsQuestions.length,
  CHEM: chemistryQuestions.length,
  CH_HUM: chineseHumanitiesQuestions.length + chineseHumanitiesExtraQuestions.length,
  CH_SCI: chineseStemQuestions.length + chineseStemExtraQuestions.length,
};

const SUBJECT_PURPOSE: Record<string, { en: string; zh: string; edition: string }> = {
  MATH: {
    edition: "2025 Edition",
    en: "Assesses fundamental mathematical skills, logical thinking and problem-solving competence to verify readiness for undergraduate study and further coursework in mathematics, science and engineering in China.",
    zh: "考查国际学生对数学基础知识的掌握、逻辑思维与解题能力，为来华攻读本科及后续理工科课程奠定数学基础。",
  },
  PHYS: {
    edition: "2025 Edition",
    en: "Assesses core physics competencies, scientific thinking and cross-disciplinary application needed for university-level physics and majors such as mechanical, electrical and materials engineering.",
    zh: "考查国际学生来华攻读理工科本科所需的核心物理知识、科学思维与跨学科应用能力，支撑机械、电气、材料等专业学习。",
  },
  CHEM: {
    edition: "2025 Edition",
    en: "Assesses fundamental chemical knowledge, scientific reasoning and experimental inquiry needed for university-level chemistry and majors such as chemistry, chemical engineering, materials and environmental engineering.",
    zh: "考查国际学生来华攻读理工科本科所需的基础化学知识、科学思维与实验探究能力，支撑化学、化工、材料与环境工程等专业学习。",
  },
  CH_HUM: {
    edition: "2025 Edition",
    en: "Assesses academic Chinese proficiency across six single-answer item types applied to humanities disciplines — literature, philosophy, history, law, education and the arts.",
    zh: "通过六类单选题型考查国际学生在文学、哲学、历史、法学、教育学与艺术等人文社科语境下的学术中文能力。",
  },
  CH_SCI: {
    edition: "2025 Edition",
    en: "Assesses academic Chinese proficiency across six single-answer item types applied to STEM terminology — mathematical symbols, physical laws, chemical equations, laboratory language and scientific reading.",
    zh: "通过六类单选题型考查国际学生在数学符号、物理规律、化学方程式、实验术语与科技文献阅读中的学术中文能力。",
  },
};

export type CurriculumSubject = SeedSubject & {
  topics: SeedTopic[];
  practiceItems: number;
  edition: string;
  purposeEn: string;
  purposeZh: string;
};

export const CURRICULUM: CurriculumSubject[] = SUBJECT_SEEDS.map((subject) => ({
  ...subject,
  topics: TOPIC_SEEDS.filter((topic) => topic.subjectCode === subject.code).sort(
    (a, b) => a.order - b.order,
  ),
  practiceItems: BANK_SIZES[subject.code] ?? 0,
  edition: SUBJECT_PURPOSE[subject.code]?.edition ?? "2025 Edition",
  purposeEn: SUBJECT_PURPOSE[subject.code]?.en ?? subject.blurbEn,
  purposeZh: SUBJECT_PURPOSE[subject.code]?.zh ?? subject.blurbZh,
}));

export function getSubject(code: string) {
  return CURRICULUM.find((subject) => subject.code === code.toUpperCase()) ?? null;
}

export function getTopic(code: string) {
  return TOPIC_SEEDS.find((topic) => topic.code === code) ?? null;
}
