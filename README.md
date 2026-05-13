# Three-Way Match Engine API

A powerful procurement validation system for matching Purchase Orders (PO), Goods Received Notes (GRN), and Invoices to ensure accuracy and prevent financial discrepancies.

## 🚀 Live Deployment

**Deployed on Vercel:** [https://three-way-match-engine.vercel.app/](https://three-way-match-engine.vercel.app/)

## 📋 Overview

The Three-Way Match Engine validates supply chain documents by cross-referencing quantities and dates across:
- **PO (Purchase Order)**: What was ordered
- **GRN (Goods Received Note)**: What was received
- **Invoice**: What is being billed

The system detects mismatches that could indicate fraud, errors, or discrepancies in procurement.

## ✨ Features

- ✅ PDF document parsing with automatic text extraction
- ✅ AI-powered document parsing using Google Generative AI (Gemini)
- ✅ Three-way matching validation algorithm
- ✅ MongoDB cloud storage with automatic match tracking
- ✅ RESTful API with comprehensive Swagger documentation
- ✅ File upload validation
- ✅ Automatic document type detection (PO, GRN, Invoice)
- ✅ CORS enabled for cross-origin requests

## 🏗️ Project Architecture

```
three-way-match-engine/
├── src/
│   ├── app.js                      # Express app setup & Swagger config
│   ├── config/
│   │   └── db.js                   # MongoDB connection
│   ├── controllers/
│   │   └── document.controller.js  # Request handlers
│   ├── middleware/
│   │   └── upload.middleware.js    # Multer file upload config
│   ├── models/
│   │   ├── Document.js             # Document schema
│   │   └── MatchResult.js          # Match result schema
│   ├── routes/
│   │   └── document.routes.js      # API endpoints
│   ├── services/
│   │   ├── gemini.service.js       # AI parsing service
│   │   ├── match.service.js        # Three-way match logic
│   │   └── parser.service.js       # Parser utilities
│   └── utils/
│       └── extractText.js          # PDF text extraction
├── uploads/                         # Temporary uploaded files
├── images/                          # Documentation & testing screenshots
├── package.json                     # Dependencies
└── .env                            # Environment variables
```

## 📦 Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **AI/ML:** Google Generative AI (Gemini API)
- **Documentation:** Swagger/OpenAPI
- **File Handling:** Multer, pdf-parse
- **Server:** Nodemon (development), Node.js (production)

## 🔧 Installation

### Prerequisites
- Node.js (v14+)
- MongoDB Atlas account
- Google Gemini API key

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/three-way-match-engine.git
   cd three-way-match-engine
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create `.env` file**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables**
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_atlas_connection_string
   GEMINI_API_KEY=your_google_gemini_api_key
   ```

5. **Start the server**
   ```bash
   npm run dev
   ```

   Server will run on `http://localhost:5000`

## 📡 API Endpoints

### 1. Home Route
```
GET /
```
Returns greeting with API details and Swagger documentation link.

**Response:**
```json
{
  "message": "Welcome to Three-Way Match Engine API",
  "documentation": {
    "url": "http://localhost:5000/api-docs",
    "description": "Interactive API documentation with Swagger UI"
  },
  "endpoints": { ... },
  "features": [ ... ]
}
```

### 2. Upload Document
```
POST /api/documents/upload
```
Upload and parse a PDF document (PO, GRN, or Invoice).

**Request:**
- Form Data:
  - `file` (required): PDF file
  - `documentType` (required): "po" | "grn" | "invoice"

**Response (201):**
```json
{
  "success": true,
  "document": {
    "_id": "document_id",
    "documentType": "po",
    "poNumber": "CI4PO12345",
    "parsedData": { ... },
    "filePath": "uploads/filename.pdf"
  }
}
```

**Errors (400/500):**
```json
{
  "success": false,
  "message": "File is required" | "Document type is required"
}
```

### 3. Get Document Details
```
GET /api/documents/:id
```
Retrieve parsed document details by document ID.

**Response:**
```json
{
  "_id": "document_id",
  "documentType": "po",
  "poNumber": "CI4PO12345",
  "parsedData": {
    "poNumber": "CI4PO12345",
    "poDate": "2026-03-17",
    "vendorName": "M/s AFP",
    "items": [...]
  }
}
```

### 4. Get Match Result
```
GET /api/match/:poNumber
```
Get three-way matching validation result for a PO.

**Response:**
```json
{
  "_id": "result_id",
  "poNumber": "CI4PO12345",
  "status": "matched" | "mismatched" | "insufficient_documents",
  "reasons": [
    "invoice_qty_exceeds_po_qty",
    "grn_qty_exceeds_po_qty",
    "invoice_date_after_po_date"
  ],
  "createdAt": "2026-03-25T10:30:00Z"
}
```

## 🔍 Three-Way Match Logic

The engine validates:

| Validation | Rule | Error Message |
|-----------|------|---------------|
| Invoice Qty ≤ PO Qty | Invoice quantity must not exceed PO | `invoice_qty_exceeds_po_qty` |
| Invoice Qty ≤ GRN Qty | Invoice quantity must not exceed received quantity | `invoice_qty_exceeds_grn_qty` |
| GRN Qty ≤ PO Qty | Received quantity must not exceed ordered | `grn_qty_exceeds_po_qty` |
| Invoice Date ≤ PO Date | Invoice date must not be after PO date | `invoice_date_after_po_date` |
| All Documents Present | At least 1 PO, 1 GRN, and 1 Invoice | `insufficient_documents` |

**Match Status:**
- ✅ `matched`: All validations passed
- ❌ `mismatched`: One or more validations failed
- ⚠️ `insufficient_documents`: Missing related documents

## 📊 API Documentation (Swagger)

Interactive API documentation is available at:

```
http://localhost:5000/api-docs
```

### Features:
- 📖 Complete endpoint documentation
- 🧪 Try-it-out functionality
- 📋 Request/response schemas
- 🔍 Parameter descriptions
- 📝 Sample responses

![Swagger UI](images/add_swagger_doc.png)

## 💾 Database Structure

### MongoDB Collections

#### 1. Documents Collection
Stores all uploaded and parsed documents.

![MongoDB Documents](images/mongoDB_clustor_collection.png)

```javascript
{
  _id: ObjectId,
  documentType: "po" | "grn" | "invoice",
  poNumber: String,
  parsedData: {
    poNumber: String,
    poDate: Date,
    vendorName: String,
    items: [{
      sku: String,
      description: String,
      quantity: Number
    }]
  },
  filePath: String,
  createdAt: Date,
  updatedAt: Date
}
```

#### 2. Match Results Collection
Stores matching validation results.

![MongoDB Match Results](images/mongodb_clustor_collection_matchresult.png)

```javascript
{
  _id: ObjectId,
  poNumber: String,
  status: "matched" | "mismatched" | "insufficient_documents",
  reasons: [String],
  createdAt: Date,
  updatedAt: Date
}
```

## 🧪 Testing Results

### Upload PO Document
![Upload PO](images/upload_po.png)

### Upload GRN Document
![Upload GRN](images/upload_grn.png)

### Upload Invoice Document
![Upload Invoice](images/upload_invoice.png)

### Get Parsed Document
![Get Document](images/get_parse_document.png)

### Get Match Result
![Get Match Result](images/get_match_result.png)

## 🔐 Validation Rules

### File Upload Validation
- ✓ File is required
- ✓ Document type is required
- ✓ Document type must be one of: `po`, `grn`, `invoice`
- ✓ File must be PDF format
- ✓ File size limit: 10MB

### Data Validation
- ✓ PO Number extraction from document
- ✓ Invoice Number extraction from document
- ✓ GRN Number extraction from document
- ✓ Quantity validation for three-way matching

## 🚀 Deployment

Deployed on **Vercel** with the following configuration:

- **URL:** https://three-way-match-engine.vercel.app/
- **Environment:** Production
- **Database:** MongoDB Atlas (Cloud)
- **API Keys:** Secured with environment variables

### Deployment Steps:

1. **Connect GitHub Repository to Vercel**
2. **Set Environment Variables**
   - `MONGODB_URI`
   - `GEMINI_API_KEY`
   - `PORT`

3. **Deploy** - Automatic deployment on push to main branch

## 📝 Usage Example

### Complete Workflow:

```bash
# 1. Upload PO
curl -X POST http://localhost:5000/api/documents/upload \
  -F "file=@po.pdf" \
  -F "documentType=po"

# 2. Upload GRN
curl -X POST http://localhost:5000/api/documents/upload \
  -F "file=@grn.pdf" \
  -F "documentType=grn"

# 3. Upload Invoice
curl -X POST http://localhost:5000/api/documents/upload \
  -F "file=@invoice.pdf" \
  -F "documentType=invoice"

# 4. Get Match Result
curl http://localhost:5000/api/match/CI4PO12345
```

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| MongoDB connection error | Verify `MONGODB_URI` in `.env` |
| Gemini API errors | Check `GEMINI_API_KEY` validity |
| File upload fails | Ensure file is PDF and < 10MB |
| Port already in use | Change `PORT` in `.env` |

## 📚 Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| express | ^5.2.1 | Web framework |
| mongoose | ^9.6.2 | MongoDB ODM |
| multer | ^2.1.1 | File upload |
| pdf-parse | ^1.1.1 | PDF text extraction |
| @google/generative-ai | ^0.24.1 | AI parsing |
| swagger-jsdoc | ^6.2.8 | API documentation |
| swagger-ui-express | ^5.0.1 | Swagger UI |
| cors | ^2.8.6 | Cross-origin support |
| dotenv | ^17.4.2 | Environment config |
| nodemon | ^3.1.14 | Dev auto-reload |

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 📞 Support

For issues and questions:
- Open an issue on GitHub
- phone no: +91-7310839922
- Email: adamyakumar2307@gmail.com

## 🎯 Roadmap

- [ ] Advanced authentication (JWT)
- [ ] Bulk document upload
- [ ] Export reports (PDF, Excel)
- [ ] Email notifications
- [ ] Dashboard UI
- [ ] API rate limiting
- [ ] Data visualization

## ✅ Checklist

- [x] Three-way matching algorithm
- [x] API documentation with Swagger
- [x] File upload validation
- [x] MongoDB integration
- [x] AI-powered parsing
- [x] Production deployment
- [ ] User authentication
- [ ] Advanced analytics

---

**Made with ❤️ | Three-Way Match Engine API**
