const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload.middleware");

const {
  uploadDocument,
  getDocument,
  getMatchResult,
} = require("../controllers/document.controller");

router.post(
  "/documents/upload",
  upload.single("file"),
  uploadDocument
);

router.get("/documents/:id", getDocument);

router.get("/match/:poNumber", getMatchResult);

module.exports = router;