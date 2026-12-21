export type SchoolStage = {
  id: string;
  name: string;
  startAge: number;
  endAge: number;
  gradeLabels: readonly string[];
  compulsory: boolean;
  dailyHours?: number;
  track?: string;
};

export type SchoolTemplate = {
  id: string;
  stages: readonly SchoolStage[];
  finalExams: readonly { id: string; name: string; age: number }[];
  gradingScale: 'letters' | 'percentages' | 'gpa' | 'bands';
  university: { entryMethod: 'grades_only' | 'entrance_exam' | 'exam_plus_grades'; typicalDegreeYears: number; gradingScale: string; entryTests: readonly string[] };
  homeschoolAllowed: boolean;
  terms: { startMonth: number; count: number };
};

const labels = (prefix: string, start: number, end: number) => Array.from({ length: end - start + 1 }, (_, index) => `${prefix} ${index + start}`);
const compulsory = true;

export const schoolTemplates: Record<string, SchoolTemplate> = {
  us_style: {
    id: 'us_style', stages: [
      { id: 'preschool', name: 'Preschool', startAge: 3, endAge: 5, gradeLabels: ['Preschool', 'Pre-K', 'Kindergarten'], compulsory: false },
      { id: 'elementary', name: 'Elementary school', startAge: 6, endAge: 10, gradeLabels: labels('Grade', 1, 5), compulsory },
      { id: 'middle', name: 'Middle school', startAge: 11, endAge: 13, gradeLabels: labels('Grade', 6, 8), compulsory },
      { id: 'high', name: 'High school', startAge: 14, endAge: 17, gradeLabels: labels('Grade', 9, 12), compulsory },
      { id: 'tertiary', name: 'Further study', startAge: 18, endAge: 22, gradeLabels: ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5'], compulsory: false },
    ], finalExams: [{ id: 'diploma', name: 'High school diploma', age: 17 }], gradingScale: 'letters',
    university: { entryMethod: 'grades_only', typicalDegreeYears: 4, gradingScale: 'GPA', entryTests: ['College readiness test'] }, homeschoolAllowed: true, terms: { startMonth: 9, count: 2 },
  },
  british_style: {
    id: 'british_style', stages: [
      { id: 'early', name: 'Early years', startAge: 3, endAge: 4, gradeLabels: ['Nursery', 'Reception'], compulsory: false },
      { id: 'primary', name: 'Primary school', startAge: 5, endAge: 10, gradeLabels: labels('Year', 1, 6), compulsory },
      { id: 'secondary', name: 'Secondary school', startAge: 11, endAge: 15, gradeLabels: labels('Year', 7, 11), compulsory },
      { id: 'sixth_form', name: 'Sixth form or college', startAge: 16, endAge: 17, gradeLabels: ['Year 12', 'Year 13'], compulsory: false },
      { id: 'tertiary', name: 'Further study', startAge: 18, endAge: 22, gradeLabels: labels('Year', 1, 5), compulsory: false },
    ], finalExams: [{ id: 'gcse', name: 'GCSE or national exams', age: 15 }, { id: 'a_level', name: 'Advanced level exams', age: 17 }], gradingScale: 'bands',
    university: { entryMethod: 'exam_plus_grades', typicalDegreeYears: 3, gradingScale: 'honours bands', entryTests: ['Subject examinations'] }, homeschoolAllowed: true, terms: { startMonth: 9, count: 3 },
  },
  continental_europe_style: {
    id: 'continental_europe_style', stages: [
      { id: 'early', name: 'Early education', startAge: 3, endAge: 5, gradeLabels: ['Early group 1', 'Early group 2', 'Early group 3'], compulsory: false },
      { id: 'primary', name: 'Primary school', startAge: 6, endAge: 11, gradeLabels: labels('Class', 1, 6), compulsory },
      { id: 'secondary_academic', name: 'Academic secondary route', startAge: 12, endAge: 17, gradeLabels: labels('Class', 7, 12), compulsory, track: 'academic or vocational routes vary by country' },
      { id: 'tertiary', name: 'Further study', startAge: 18, endAge: 22, gradeLabels: labels('Year', 1, 5), compulsory: false },
    ], finalExams: [{ id: 'leaving', name: 'School leaving certificate', age: 17 }], gradingScale: 'percentages',
    university: { entryMethod: 'grades_only', typicalDegreeYears: 3, gradingScale: 'ECTS-style credits', entryTests: ['Country-specific subject assessment'] }, homeschoolAllowed: false, terms: { startMonth: 9, count: 2 },
  },
  south_asia_style: {
    id: 'south_asia_style', stages: [
      { id: 'early', name: 'Early years', startAge: 3, endAge: 5, gradeLabels: ['Nursery', 'Kindergarten 1', 'Kindergarten 2'], compulsory: false },
      { id: 'primary', name: 'Primary school', startAge: 6, endAge: 10, gradeLabels: labels('Class', 1, 5), compulsory },
      { id: 'middle', name: 'Middle school', startAge: 11, endAge: 13, gradeLabels: labels('Class', 6, 8), compulsory },
      { id: 'secondary', name: 'Secondary school', startAge: 14, endAge: 15, gradeLabels: ['Class 9', 'Class 10'], compulsory },
      { id: 'higher_secondary', name: 'Higher secondary', startAge: 16, endAge: 17, gradeLabels: ['Class 11', 'Class 12'], compulsory: false },
      { id: 'tertiary', name: 'Further study', startAge: 18, endAge: 22, gradeLabels: labels('Year', 1, 5), compulsory: false },
    ], finalExams: [{ id: 'secondary', name: 'Secondary school certificate', age: 15 }, { id: 'higher_secondary', name: 'Higher secondary certificate', age: 17 }], gradingScale: 'percentages',
    university: { entryMethod: 'exam_plus_grades', typicalDegreeYears: 4, gradingScale: 'percentages or GPA', entryTests: ['National or university entrance test'] }, homeschoolAllowed: true, terms: { startMonth: 4, count: 2 },
  },
  east_asia_style: {
    id: 'east_asia_style', stages: [
      { id: 'early', name: 'Early childhood education', startAge: 3, endAge: 5, gradeLabels: ['Kindergarten 1', 'Kindergarten 2', 'Kindergarten 3'], compulsory: false },
      { id: 'primary', name: 'Primary school', startAge: 6, endAge: 11, gradeLabels: labels('Grade', 1, 6), compulsory },
      { id: 'lower_secondary', name: 'Lower secondary', startAge: 12, endAge: 14, gradeLabels: labels('Grade', 7, 9), compulsory },
      { id: 'upper_secondary', name: 'Upper secondary', startAge: 15, endAge: 17, gradeLabels: labels('Grade', 10, 12), compulsory: false },
      { id: 'tertiary', name: 'Further study', startAge: 18, endAge: 22, gradeLabels: labels('Year', 1, 5), compulsory: false },
    ], finalExams: [{ id: 'lower_secondary', name: 'Lower secondary leaving exam', age: 14 }, { id: 'university', name: 'University entrance examination', age: 17 }], gradingScale: 'percentages',
    university: { entryMethod: 'entrance_exam', typicalDegreeYears: 4, gradingScale: 'GPA or percentages', entryTests: ['National university entrance exam'] }, homeschoolAllowed: false, terms: { startMonth: 4, count: 3 },
  },
  middle_east_north_africa_style: {
    id: 'middle_east_north_africa_style', stages: [
      { id: 'early', name: 'Kindergarten', startAge: 3, endAge: 5, gradeLabels: ['Kindergarten 1', 'Kindergarten 2', 'Kindergarten 3'], compulsory: false },
      { id: 'primary', name: 'Primary school', startAge: 6, endAge: 11, gradeLabels: labels('Grade', 1, 6), compulsory },
      { id: 'preparatory', name: 'Preparatory school', startAge: 12, endAge: 14, gradeLabels: labels('Grade', 7, 9), compulsory },
      { id: 'secondary', name: 'Secondary school', startAge: 15, endAge: 17, gradeLabels: labels('Grade', 10, 12), compulsory: false },
      { id: 'tertiary', name: 'Further study', startAge: 18, endAge: 22, gradeLabels: labels('Year', 1, 5), compulsory: false },
    ], finalExams: [{ id: 'secondary', name: 'Secondary school leaving exams', age: 17 }], gradingScale: 'percentages',
    university: { entryMethod: 'exam_plus_grades', typicalDegreeYears: 4, gradingScale: 'GPA or percentages', entryTests: ['University placement examination'] }, homeschoolAllowed: true, terms: { startMonth: 9, count: 2 },
  },
  sub_saharan_africa_style: {
    id: 'sub_saharan_africa_style', stages: [
      { id: 'early', name: 'Early childhood', startAge: 3, endAge: 5, gradeLabels: ['Nursery', 'Preschool', 'Reception'], compulsory: false },
      { id: 'primary', name: 'Primary school', startAge: 6, endAge: 11, gradeLabels: labels('Standard', 1, 6), compulsory },
      { id: 'junior_secondary', name: 'Junior secondary', startAge: 12, endAge: 14, gradeLabels: labels('Form', 1, 3), compulsory },
      { id: 'senior_secondary', name: 'Senior secondary', startAge: 15, endAge: 17, gradeLabels: labels('Form', 4, 6), compulsory: false },
      { id: 'tertiary', name: 'Further study', startAge: 18, endAge: 22, gradeLabels: labels('Year', 1, 5), compulsory: false },
    ], finalExams: [{ id: 'primary', name: 'Primary leaving examination', age: 11 }, { id: 'secondary', name: 'Secondary school certificate', age: 17 }], gradingScale: 'percentages',
    university: { entryMethod: 'exam_plus_grades', typicalDegreeYears: 4, gradingScale: 'GPA or percentages', entryTests: ['National school leaving examination'] }, homeschoolAllowed: true, terms: { startMonth: 1, count: 3 },
  },
  latin_america_style: {
    id: 'latin_america_style', stages: [
      { id: 'early', name: 'Early education', startAge: 3, endAge: 5, gradeLabels: ['Preschool 1', 'Preschool 2', 'Preschool 3'], compulsory: false },
      { id: 'primary', name: 'Primary school', startAge: 6, endAge: 11, gradeLabels: labels('Grade', 1, 6), compulsory },
      { id: 'lower_secondary', name: 'Lower secondary', startAge: 12, endAge: 14, gradeLabels: labels('Grade', 7, 9), compulsory },
      { id: 'upper_secondary', name: 'Upper secondary', startAge: 15, endAge: 17, gradeLabels: labels('Grade', 10, 12), compulsory: false },
      { id: 'tertiary', name: 'Further study', startAge: 18, endAge: 22, gradeLabels: labels('Year', 1, 5), compulsory: false },
    ], finalExams: [{ id: 'secondary', name: 'Secondary school completion exam', age: 17 }], gradingScale: 'percentages',
    university: { entryMethod: 'exam_plus_grades', typicalDegreeYears: 5, gradingScale: 'percentages', entryTests: ['University entrance examination'] }, homeschoolAllowed: true, terms: { startMonth: 3, count: 2 },
  },
};

export const templateIds = Object.keys(schoolTemplates);

export function stageForAge(templateId: string, age: number) {
  const template = schoolTemplates[templateId];
  return template?.stages.find((stage) => age >= stage.startAge && age <= stage.endAge);
}

export function gradeLabelForAge(templateId: string, age: number, fallbackGrade = 0) {
  const stage = stageForAge(templateId, age);
  if (!stage) return `Year ${Math.max(1, age - 17)}`;
  const label = stage.gradeLabels[age - stage.startAge];
  return label ?? stage.gradeLabels[Math.min(fallbackGrade, stage.gradeLabels.length - 1)] ?? stage.name;
}
