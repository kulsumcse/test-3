const express = require("express");
const router = express.Router();
const upload = require("../middleware/multer");

router.post("/upload", (req, res) => {
  upload.single("file")(req, res, (err) => {
    if (err) {
      return res.status(400).json({ message: err.message });
    }
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded!" });
    }
    res.status(200).json({
      message: "File uploaded successfully",
      file: req.file,
    });
  });
});

module.exports = router;
