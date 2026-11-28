import { v4 as uuidv4 } from "uuid";
export default function UsersDao(db) {
  const findUserByCredentials = (username, password) =>
    db.users.find((user) => user.username === username && user.password === password);
  const findUserByUsername = (username) =>
    db.users.find((user) => user.username === username);
  const findUserById = (userId) => db.users.find((user) => user._id === userId);
  const findUsersForCourse = (courseId) =>
    db.users.filter((user) =>
      db.enrollments.some((e) => e.user === user._id && e.course === courseId),
    );
  const createUser = (user) => {
    const newUser = { ...user, _id: uuidv4() };
    db.users = [...db.users, newUser];
    return newUser;
  };
  const updateUser = (userId, userUpdates) => {
    db.users = db.users.map((u) => (u._id === userId ? { ...u, ...userUpdates } : u));
    return findUserById(userId);
  };
  return {
    findUserByCredentials,
    findUserByUsername,
    findUserById,
    findUsersForCourse,
    createUser,
    updateUser,
  };
}
