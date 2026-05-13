const extractTextFromPDF = require("../utils/extractText");
const parseDocumentWithGemini = require("../services/gemini.service");
const Document = require("../models/Document");
const MatchResult = require("../models/MatchResult");
const performThreeWayMatch = require("../services/match.service");

const uploadDocument = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "File is required",
      });
    }

    const { documentType } = req.body;

    if (!documentType) {
      return res.status(400).json({
        success: false,
        message: "Document type is required (po, grn, or invoice)",
      });
    }

    const filePath = req.file.path;

    const text = await extractTextFromPDF(filePath);

    const parsedData = await parseDocumentWithGemini(
      text,
      documentType
    );

    const poNumber = parsedData.poNumber;

    const savedDocument = await Document.create({
      documentType,
      poNumber,
      parsedData,
      filePath,
    });

    await performThreeWayMatch(poNumber);

    res.status(201).json({
      success: true,
      document: savedDocument,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getDocument = async (req, res) => {
  try {
    const document = await Document.findById(req.params.id);

    res.json(document);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMatchResult = async (req, res) => {
  try {
    const matchResult = await MatchResult.findOne({
      poNumber: req.params.poNumber,
    });

    res.json(matchResult);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  uploadDocument,
  getDocument,
  getMatchResult,
};