import { COURSES } from "../models/courses.js";

interface CourseEntry {
    course_id: string;
    grade: string;
}

interface SemesterEntry {
    year: number;
    term: number;
    courses: CourseEntry[];
}

interface UserRequirements {
  humanRights?: boolean;
  summerTraining1?: boolean;
  summerTraining2?: boolean;
}


const GRADE_POINTS: Record<string, number> = {'A+': 4.0, 'A': 4.0, 'A-': 3.7, 'B+': 3.3, 'B': 3.0, 'B-': 2.7, 'C+': 2.3, 'C': 2.0, 'C-': 1.7, 'D+': 1.3, 'D': 1.0, 'F': 0.0}

export const calculateAcademicStats = (semesters: SemesterEntry[], requirements: UserRequirements | null = {}) => {

    const sorted = [...semesters].sort(
        (a, b) => (a.year * 10 + a.term) - (b.year * 10 + b.term)
    );

    const seenCourses = new Set<string>();
    let totalCumulativePoints = 0;
    let totalCumulativeHours = 0;
    let totalEarnedHours = 0;

    let alerts = 0;

    const semestersStats = new Array(sorted.length);

    for (let i = sorted.length - 1; i>= 0; i--) {
        const sem = sorted[i];
        let semPoints = 0;
        let semHours = 0;

        for (const c of sem.courses) {
            const hours = COURSES[c.course_id].credits;
            const points = GRADE_POINTS[c.grade];

            semPoints += points * hours;
            semHours += hours;

            if (!seenCourses.has(c.course_id)) {
                seenCourses.add(c.course_id);
                totalCumulativeHours += hours;
                totalCumulativePoints += points * hours;

                if (c.grade !== 'F') {
                    totalEarnedHours += hours;
                }
            }
        }

        const semGpa = semHours > 0 ? Number((semPoints / semHours).toFixed(3)) : 0;

        if (semGpa < 2.0) alerts += 1;

        semestersStats[i] = {
            year: sem.year,
            term: sem.term,
            semesterHours: semHours,
            semesterGpa: semGpa,
            courses: sem.courses,
        };
    }

    const cgpa = totalCumulativeHours > 0 ? Number((totalCumulativePoints / totalCumulativeHours).toFixed(3)) : 0;
    
    if (requirements?.humanRights === true) totalEarnedHours += 2;
    if (requirements?.summerTraining1 === true) totalEarnedHours += 2;
    if (requirements?.summerTraining2 === true) totalEarnedHours += 2;

    let canRegister = 14;
    if (cgpa >= 3.0) canRegister = 21;
    else if (cgpa >= 2.0) canRegister = 18;

    let level = 1;
    if (totalEarnedHours >= 104) level = 4;
    else if (totalEarnedHours >= 69) level = 3;
    else if (totalEarnedHours >= 36) level = 2;
    

    return {
        stats: 
        {
            cgpa,
            totalEarnedHours,
            canRegister,
            alerts,
            level,
            semesters: semestersStats,
            requirements
        }
    };
}