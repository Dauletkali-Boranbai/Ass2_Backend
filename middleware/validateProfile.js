const REQUIRED_FIELDS = ['name', 'email', 'title', 'bio'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const isFilledString = (value) => typeof value === 'string' && value.trim() !== '';

const validateProfile = (req, res, next) => {
  const body = req.body || {};
  const details = [];

  for (const field of REQUIRED_FIELDS) {
    if (!isFilledString(body[field])) {
      details.push(`${field} is required and must be a non-empty string`);
    }
  }

  if (isFilledString(body.email) && !EMAIL_PATTERN.test(body.email.trim())) {
    details.push('email must be a valid email address');
  }

  if (body.skills !== undefined
      && !(Array.isArray(body.skills) && body.skills.every(isFilledString))) {
    details.push('skills must be an array of non-empty strings');
  }

  if (details.length > 0) {
    return res.status(400).json({ error: 'Validation failed', details });
  }

  next();
};

module.exports = validateProfile;
