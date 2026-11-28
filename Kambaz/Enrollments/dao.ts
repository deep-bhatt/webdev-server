import { v4 as uuidv4 } from "uuid";
export default function EnrollmentsDao(db) {
  function isEnrolled(userId, courseId) {
    return db.enrollments.some((e) => e.user === userId && e.course === courseId);
  }
  function enrollUserInCourse(userId, courseId) {
    if (isEnrolled(userId, courseId)) return;
    db.enrollments = [...db.enrollments, { _id: uuidv4(), user: userId, course: courseId }];
  }
  function unenrollUserFromCourse(userId, courseId) {
    db.enrollments = db.enrollments.filter(
      (e) => !(e.user === userId && e.course === courseId),
    );
  }
  return { enrollUserInCourse, unenrollUserFromCourse };
}
