let profiles = [
  {
    id: 1,
    name: 'Aruzhan Sadykova',
    email: 'aruzhan@example.com',
    title: 'Frontend Developer',
    bio: 'Builds accessible web interfaces.',
    skills: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 2,
    name: 'Timur Akhmetov',
    email: 'timur@example.com',
    title: 'Backend Developer',
    bio: 'Works with Node.js and REST APIs.',
    skills: ['Node.js', 'Express'],
  },
];

let nextId = 3;

const getAll = () => profiles;

const getById = (id) => profiles.find((profile) => profile.id === id);

const getByEmail = (email) =>
  profiles.find((profile) => profile.email.toLowerCase() === email.toLowerCase());

const getBySkill = (skill) =>
  profiles.filter((profile) =>
    profile.skills.some((item) => item.toLowerCase() === skill.toLowerCase()));

const create = (data) => {
  const profile = { id: nextId++, ...data };
  profiles.push(profile);
  return profile;
};

const update = (id, data) => {
  const index = profiles.findIndex((profile) => profile.id === id);
  if (index === -1) return undefined;

  profiles[index] = { id, ...data };
  return profiles[index];
};

const remove = (id) => {
  const profile = getById(id);
  profiles = profiles.filter((item) => item.id !== id);
  return profile;
};

module.exports = { getAll, getById, getByEmail, getBySkill, create, update, remove };
