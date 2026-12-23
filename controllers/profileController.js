const profileModel = require('../models/profileModel');

// Helper to parse and validate positive integer IDs from URL params
const parseProfileId = (rawId) => {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return id;
};

// GET /api/profiles
const getAllProfiles = (req, res, next) => {
  try {
    const profiles = profileModel.getAllProfiles();
    res.status(200).json({
      success: true,
      count: profiles.length,
      data: profiles,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/profiles/:id
const getProfileById = (req, res, next) => {
  try {
    const id = parseProfileId(req.params.id);
    if (id === null) {
      return res.status(400).json({
        success: false,
        error: 'Profile ID must be a positive integer',
      });
    }

    const profile = profileModel.getProfileById(id);
    if (!profile) {
      return res.status(404).json({
        success: false,
        error: `Profile with ID ${id} not found`,
      });
    }

    res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/profiles
const createProfile = (req, res, next) => {
  try {
    const newProfile = profileModel.createProfile(req.body);
    res.status(201).json({
      success: true,
      message: 'Profile created successfully',
      data: newProfile,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/profiles/:id
const updateProfile = (req, res, next) => {
  try {
    const id = parseProfileId(req.params.id);
    if (id === null) {
      return res.status(400).json({
        success: false,
        error: 'Profile ID must be a positive integer',
      });
    }

    const updatedProfile = profileModel.updateProfile(id, req.body);
    if (!updatedProfile) {
      return res.status(404).json({
        success: false,
        error: `Profile with ID ${id} not found`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: updatedProfile,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/profiles/:id
const deleteProfile = (req, res, next) => {
  try {
    const id = parseProfileId(req.params.id);
    if (id === null) {
      return res.status(400).json({
        success: false,
        error: 'Profile ID must be a positive integer',
      });
    }

    const deletedProfile = profileModel.deleteProfile(id);
    if (!deletedProfile) {
      return res.status(404).json({
        success: false,
        error: `Profile with ID ${id} not found`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Profile deleted successfully',
      data: deletedProfile,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile,
};