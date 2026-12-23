const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validates required fields for creating or updating a profile
const validateProfile = (req, res, next) => {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({
      success: false,
      error: 'Request body must be a valid JSON object',
    });
  }

  const { name, email, professionalTitle, biography, skills } = req.body;
  const errors = [];

  if (typeof name !== 'string' || name.trim() === '') {
    errors.push('Field "name" is required and must be a non-empty string');
  }

  if (typeof email !== 'string' || email.trim() === '') {
    errors.push('Field "email" is required and must be a non-empty string');
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.push('Field "email" must be a valid email address');
  }

  if (typeof professionalTitle !== 'string' || professionalTitle.trim() === '') {
    errors.push('Field "professionalTitle" is required and must be a non-empty string');
  }

  if (typeof biography !== 'string' || biography.trim() === '') {
    errors.push('Field "biography" is required and must be a non-empty string');
  }

  if (skills !== undefined) {
    const validSkills =
      Array.isArray(skills) &&
      skills.every((item) => typeof item === 'string' && item.trim() !== '');
    if (!validSkills) {
      errors.push('Field "skills" must be an array of non-empty strings');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      details: errors,
    });
  }

  next();
};

module.exports = validateProfile;