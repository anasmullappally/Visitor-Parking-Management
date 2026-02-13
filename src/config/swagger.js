import swaggerJsdoc from 'swagger-jsdoc';
import { PORT } from './env.js';

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Visitor Parking Management API',
            version: '1.0.0',
            description: 'API documentation for the Visitor Parking Management system. \n\n ### Default Admin Credentials: \n - **Email**: `admin@visitor.com` \n - **Password**: `Password123` \n',
        },
        servers: [
            {
                url: `http://localhost:${PORT}`,
                description: 'Development server',
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
            schemas: {
                Visitor: {
                    type: 'object',
                    properties: {
                        id: { type: 'integer' },
                        plateNumber: { type: 'string' },
                        visitDate: { type: 'string', format: 'date' },
                        entryTime: { type: 'string', format: 'date-time' },
                        entryGate: { type: 'string' },
                        visitorName: { type: 'string' },
                        mobileNumber: { type: 'string' },
                        purposeOfVisit: { type: 'string' },
                        vehicleType: { type: 'string', nullable: true },
                        status: { type: 'string', enum: ['ENTERED', 'EXITED', 'CANCELLED'] },
                        notes: { type: 'string', nullable: true },
                        exitTime: { type: 'string', format: 'date-time', nullable: true },
                        exitGate: { type: 'string', nullable: true },
                        createdAt: { type: 'string', format: 'date-time' },
                        updatedAt: { type: 'string', format: 'date-time' },
                    },
                },
                Error: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean', example: false },
                        message: { type: 'string' },
                    },
                },
            },
        },
        security: [
            {
                bearerAuth: [],
            },
        ],
    },
    apis: ['./src/routes/*.js', './src/docs/swagger/*.js'], // Path to the API routes and docs
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
