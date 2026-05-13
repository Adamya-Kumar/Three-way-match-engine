require("dotenv").config();

const express = require("express");
const cors = require("cors");
const swaggerJsDoc = require("swagger-jsdoc");
const swaggerUiExpress = require("swagger-ui-express");

const connectDB = require("./config/db");
const documentRoutes = require("./routes/document.routes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

// Swagger Setup
const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Three-Way Match Engine API",
      version: "1.0.0",
      description: "API for validating PO, GRN, and Invoice documents",
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 5000}`,
        description: "Development server",
      },
    ],
  },
  apis: ["./src/routes/*.js"],
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use("/api-docs", swaggerUiExpress.serve, swaggerUiExpress.setup(swaggerDocs));

// Home route with greeting and Swagger documentation info
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Three-Way Match Engine API",
    description: "API for validating PO (Purchase Order), GRN (Goods Received Note), and Invoice documents",
    version: "1.0.0",
    documentation: {
      url: `https://three-way-match-engine.vercel.app/api-docs`,
      description: "Interactive API documentation with Swagger UI"
    },
    endpoints: {
      upload: "POST /api/documents/upload - Upload and parse documents (PO, GRN, Invoice)",
      getDocument: "GET /api/documents/:id - Retrieve document details by ID",
      matchResult: "GET /api/match/:poNumber - Get three-way match validation result"
    },
    features: [
      "PDF document parsing with text extraction",
      "AI-powered document parsing using Google Gemini API",
      "Three-way matching validation (PO vs GRN vs Invoice)",
      "MongoDB storage with automatic matching",
      "Comprehensive API documentation with Swagger"
    ]
  });
});

app.use("/api", documentRoutes);



const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});