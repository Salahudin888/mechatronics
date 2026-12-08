import { curriculumCourses } from "./curriculumData";

export function searchCourses(query: string) {
  const searchTerm = query.toLowerCase().trim();

  const yearMatch = searchTerm.match(/year\s*(\d+)/);
  const semesterMatch = searchTerm.match(/semester\s*(\d+)/);

  return curriculumCourses.filter((course) => {
    const matchesName =
      course.title.toLowerCase().includes(searchTerm) ||
      course.code.toLowerCase().includes(searchTerm);

    const matchesYear =
      yearMatch && semesterMatch
        ? course.year === Number(yearMatch[1]) &&
          course.semester === Number(semesterMatch[1])
        : yearMatch
          ? course.year === Number(yearMatch[1])
          : semesterMatch
            ? course.semester === Number(semesterMatch[1])
            : false;

    return matchesName || matchesYear;
  });
}