const express = require("express");
const router = express.Router();
const { getByPincode, getByArea, getSuggestions, getAll } = require("../controllers/pincodeController");

/**
 * @route   GET /api/pincode/:pincode
 * @desc    Get postal details by 6-digit pincode
 * @access  Public
 */
router.get("/pincode/:pincode", getByPincode);

/**
 * @route   GET /api/area/:name
 * @desc    Get all pincodes matching an area/locality name
 * @access  Public
 */
router.get("/area/:name", getByArea);

/**
 * @route   GET /api/suggestions?q=query
 * @desc    Autocomplete suggestions for search
 * @access  Public
 */
router.get("/suggestions", getSuggestions);

/**
 * @route   GET /api/all?page=1&limit=20
 * @desc    Get all Bangalore pincodes (paginated)
 * @access  Public
 */
router.get("/all", getAll);

module.exports = router;
