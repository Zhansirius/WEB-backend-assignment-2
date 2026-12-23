// In-memory data storage for portfolio profiles
let profiles = [
  {
    id: 1,
    name: 'Sergeyev Zhansir',
    email: 'zhansir.sergeyev@example.com',
    professionalTitle: 'Software Engineering Student',
    biography:
      'Second-year Software Engineering student at Astana IT University interested in backend development and game development.',
    skills: ['Node.js', 'Express.js', 'JavaScript', 'PostgreSQL', 'MongoDB'],
  },
  {
    id: 2,
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
    professionalTitle: 'Junior Backend Developer',
    biography:
      'Backend developer focused on building REST APIs with Node.js and Express.',
    skills: ['Node.js', 'REST API', 'Git'],
  },
];

let nextId = 3;

const getAllProfiles = () => {
  return profiles;
};

const getProfileById = (id) => {
  return profiles.find((profile) => profile.id === id) || null;
};

const createProfile = ({ name, email, professionalTitle, biography, skills }) => {
  const newProfile = {
    id: nextId++,
    name: name.trim(),
    email: email.trim(),
    professionalTitle: professionalTitle.trim(),
    biography: biography.trim(),
    skills: Array.isArray(skills) ? skills.map((s) => s.trim()) : [],
  };

  profiles.push(newProfile);
  return newProfile;
};

const updateProfile = (id, { name, email, professionalTitle, biography, skills }) => {
  const index = profiles.findIndex((profile) => profile.id === id);
  if (index === -1) {
    return null;
  }

  const existing = profiles[index];
  const updatedProfile = {
    id: existing.id,
    name: name.trim(),
    email: email.trim(),
    professionalTitle: professionalTitle.trim(),
    biography: biography.trim(),
    skills: Array.isArray(skills) ? skills.map((s) => s.trim()) : existing.skills,
  };

  profiles[index] = updatedProfile;
  return updatedProfile;
};

const deleteProfile = (id) => {
  const index = profiles.findIndex((profile) => profile.id === id);
  if (index === -1) {
    return null;
  }

  const [deleted] = profiles.splice(index, 1);
  return deleted;
};

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile,
};