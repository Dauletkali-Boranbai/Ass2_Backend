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

exports.getProfiles = (req, res) => {
  res.status(200).json(Profile.getAll());
};

exports.getProfile = (req, res) => {
  const profile = Profile.getById(req.profileId);
  if (!profile) return sendNotFound(res, req.profileId);

  res.status(200).json(profile);
};

exports.createProfile = (req, res) => {
  const profile = Profile.create(pickProfileData(req.body));
  res.status(201).json(profile);
};

exports.updateProfile = (req, res) => {
  const profile = Profile.update(req.profileId, pickProfileData(req.body));
  if (!profile) return sendNotFound(res, req.profileId);

  res.status(200).json(profile);
};

exports.deleteProfile = (req, res) => {
  const profile = Profile.remove(req.profileId);
  if (!profile) return sendNotFound(res, req.profileId);

  res.status(200).json({ message: 'Profile deleted', profile });
};
