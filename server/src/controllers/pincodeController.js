const Pincode = require("../models/Pincode");

// GET /api/pincode/:pincode
const getByPincode = async (req, res) => {
  try {
    const { pincode } = req.params;

    if (!/^\d{6}$/.test(pincode)) {
      return res.status(400).json({
        success: false,
        message: "Invalid pincode. Must be exactly 6 digits.",
      });
    }

    const result = await Pincode.findOne({ pincode });

    if (!result) {
      return res.status(404).json({
        success: false,
        message: `No data found for pincode ${pincode}. Make sure it's a Bangalore pincode.`,
      });
    }

    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// GET /api/area/:name
const getByArea = async (req, res) => {
  try {
    const { name } = req.params;

    if (!name || name.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: "Area name must be at least 2 characters.",
      });
    }

    const results = await Pincode.find({
      $or: [
        { area: { $regex: name, $options: "i" } },
        { locality: { $regex: name, $options: "i" } },
      ],
    }).limit(20);

    if (results.length === 0) {
      return res.status(404).json({
        success: false,
        message: `No areas found matching "${name}".`,
      });
    }

    res.json({ success: true, count: results.length, data: results });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// GET /api/suggestions?q=query
const getSuggestions = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || q.trim().length < 2) {
      return res.json({ success: true, data: [] });
    }

    const results = await Pincode.find(
      { $or: [{ area: { $regex: q, $options: "i" } }, { locality: { $regex: q, $options: "i" } }, { pincode: { $regex: `^${q}` } }] },
      { pincode: 1, area: 1, locality: 1, _id: 0 }
    ).limit(8);

    res.json({ success: true, data: results });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

// GET /api/all
const getAll = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const total = await Pincode.countDocuments();
    const data = await Pincode.find().skip(skip).limit(limit).sort({ pincode: 1 });

    res.json({
      success: true,
      total,
      page,
      pages: Math.ceil(total / limit),
      data,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error", error: error.message });
  }
};

module.exports = { getByPincode, getByArea, getSuggestions, getAll };
