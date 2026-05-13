# Three-Way Match Engine Backend

Backend service for uploading and processing Purchase Orders (PO), Goods Receipt Notes (GRN), and Invoices, performing automated three-way matching between documents.

---

# Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Multer
- PDF Parse
- Swagger UI

---

# Project Objective

The system allows users to:

- Upload PO, GRN, and Invoice PDF documents
- Extract structured data from PDFs
- Store parsed data in MongoDB
- Link documents using `poNumber`
- Perform item-level three-way matching
- Detect mismatches automatically
- Support out-of-order document uploads

---

# Features

- PDF Upload API
- PDF Text Extraction
- Dynamic PO Number Extraction
- MongoDB Storage
- Three-Way Matching Engine
- Match Status API
- Swagger API Documentation
- Out-of-Order Upload Handling

---

# Matching Rules

The system validates:

- GRN quantity must not exceed PO quantity
- Invoice quantity must not exceed PO quantity
- Invoice quantity must not exceed total GRN quantity
- Invoice date must not be after PO date

---

# Folder Structure

```txt
three-way-match-engine/
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   └── app.js
│
├── uploads/
├── .env
├── package.json
└── README.md