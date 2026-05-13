const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Three Way Match Engine API",
      version: "1.0.0",
      description: "Backend APIs for PO, GRN and Invoice Matching",
    },

    servers: [
      {
        url: "http://localhost:5000/api",
      },
    ],
  },

  apis: ["./src/routes/*.js"],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;