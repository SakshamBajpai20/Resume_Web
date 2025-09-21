// In-memory "database"
const users = {};       // { email: { id, email, password, name } }
const resumes = {};     // { userId: [ { id, personal, education, experience, skills } ] }

let userIdCounter = 1;
let resumeIdCounter = 1;

module.exports = {
  users,
  resumes,
  getNextUserId: () => userIdCounter++,
  getNextResumeId: () => resumeIdCounter++,
};
