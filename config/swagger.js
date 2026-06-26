const swaggerJsdoc = require("swagger-jsdoc");

const options = {
    definition: {
        openapi: "3.0.0",

        info: {
            title: "Library Management System API",
            version: "1.0.0",
            description:
                "Backend API for Library Management System"
        },

        servers: [
            {
                url: "http://localhost:5000"
            }
        ],

        components: {

            securitySchemes: {

                bearerAuth: {

                    type: "http",

                    scheme: "bearer",

                    bearerFormat: "JWT"

                }

            }

        },

        security: [

            {
                bearerAuth: []
            }

        ]

    },

    apis: [
        "./routes/*.js"
    ]

};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;