const Profile = require('../models/profileModel');

const pickProfileData = ({ name, email, title, bio, skills = [] }) => ({
  name: name.trim(),
  email: email.trim(),
  title: title.trim(),
  bio: bio.trim(),
  skills,
});

const sendNotFound = (res, id) =>
  res.status(404).json({ error: `Profile with id ${id} not found` });

const sendEmailTaken = (res, email) =>
  res.status(409).json({ error: `Email ${email} is already used by another profile` });

exports.getProfiles = (req, res) => {
  const { skill } = req.query;
  const profiles = typeof skill === 'string' ? Profile.getBySkill(skill) : Profile.getAll();

  res.status(200).json(profiles);
};

exports.getProfile = (req, res) => {
  const profile = Profile.getById(req.profileId);
  if (!profile) return sendNotFound(res, req.profileId);

  res.status(200).json(profile);
};

exports.createProfile = (req, res) => {
  const data = pickProfileData(req.body);
  if (Profile.getByEmail(data.email)) return sendEmailTaken(res, data.email);

  const profile = Profile.create(data);
  res.status(201).json(profile);
};

exports.updateProfile = (req, res) => {
  if (!Profile.getById(req.profileId)) return sendNotFound(res, req.profileId);

  const data = pickProfileData(req.body);
  const owner = Profile.getByEmail(data.email);
  if (owner && owner.id !== req.profileId) return sendEmailTaken(res, data.email);

  const profile = Profile.update(req.profileId, data);
  res.status(200).json(profile);
};

exports.deleteProfile = (req, res) => {
  const profile = Profile.remove(req.profileId);
  if (!profile) return sendNotFound(res, req.profileId);

  res.status(200).json({ message: 'Profile deleted', profile });
};
