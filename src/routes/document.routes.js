const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload.middleware");

const {
  uploadDocument,
  getDocument,
  getMatchResult,
} = require("../controllers/document.controller");

/**
 * @swagger
 * /api/documents/upload:
 *   post:
 *     summary: Upload a document (PO, GRN, or Invoice)
 *     tags: [Documents]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - file
 *               - documentType
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: PDF file to upload
 *               documentType:
 *                 type: string
 *                 enum: [po, grn, invoice]
 *                 description: Type of document
 *     responses:
 *       201:
 *         description: Document uploaded and processed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 document:
 *                   type: object
 *       400:
 *         description: Bad request - file or documentType missing
 *       500:
 *         description: Server error
 */
router.post(
  "/documents/upload",
  upload.single("file"),
  uploadDocument
);

/**
 * @swagger
 * /api/documents/{id}:
 *   get:
 *     summary: Get document details by ID
 *     tags: [Documents]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Document ID
 *     responses:
 *       200:
 *         description: Document details retrieved
 *       500:
 *         description: Server error
 */
router.get("/documents/:id", getDocument);

/**
 * @swagger
 * /api/match/{poNumber}:
 *   get:
 *     summary: Get three-way match result for a PO
 *     tags: [Matching]
 *     parameters:
 *       - in: path
 *         name: poNumber
 *         required: true
 *         schema:
 *           type: string
 *         description: PO Number
 *     responses:
 *       200:
 *         description: Match result with status and reasons
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 poNumber:
 *                   type: string
 *                 status:
 *                   type: string
 *                   enum: [matched, mismatched, insufficient_documents]
 *                 reasons:
 *                   type: array
 *                   items:
 *                     type: string
 *       500:
 *         description: Server error
 */
router.get("/match/:poNumber", getMatchResult);

module.exports = router;