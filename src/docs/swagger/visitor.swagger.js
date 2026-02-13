/**
 * @swagger
 * tags:
 *   name: Visitors
 *   description: Visitor management API
 */

/**
 * @swagger
 * /api/visitors:
 *   post:
 *     summary: Create a new visitor entry
 *     tags: [Visitors]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - plateNumber
 *               - visitDate
 *               - entryTime
 *               - entryGate
 *               - visitorName
 *               - mobileNumber
 *               - purposeOfVisit
 *             properties:
 *               plateNumber:
 *                 type: string
 *               visitDate:
 *                 type: string
 *                 format: date
 *               entryTime:
 *                 type: string
 *                 format: date-time
 *               entryGate:
 *                 type: string
 *               visitorName:
 *                 type: string
 *               mobileNumber:
 *                 type: string
 *               purposeOfVisit:
 *                 type: string
 *               vehicleType:
 *                 type: string
 *               notes:
 *                 type: string
 *     responses:
 *       201:
 *         description: Visitor created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data: { $ref: '#/components/schemas/Visitor' }
 *       400:
 *         description: Invalid input or duplicate entry
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/visitors:
 *   get:
 *     summary: List all visitors
 *     tags: [Visitors]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: plateNumber
 *         schema: { type: string }
 *         description: Filter by plate number
 *       - in: query
 *         name: visitDate
 *         schema: { type: string, format: date }
 *         description: Filter by visit date
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [ENTERED, EXITED, CANCELLED]
 *         description: Filter by status
 *     responses:
 *       200:
 *         description: List of visitors
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data:
 *                   type: array
 *                   items: { $ref: '#/components/schemas/Visitor' }
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/visitors/export:
 *   get:
 *     summary: Export visitors to Excel/PDF
 *     tags: [Visitors]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: format
 *         required: true
 *         schema:
 *           type: string
 *           enum: [excel, pdf]
 *         description: Export file format
 *       - in: query
 *         name: plateNumber
 *         schema: { type: string }
 *       - in: query
 *         name: visitDate
 *         schema: { type: string, format: date }
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [ENTERED, EXITED, CANCELLED]
 *     responses:
 *       200:
 *         description: File exported successfully
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/visitors/{id}:
 *   get:
 *     summary: Get visitor by ID
 *     tags: [Visitors]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Visitor details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data: { $ref: '#/components/schemas/Visitor' }
 *       404:
 *         description: Visitor not found
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Error' }
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/visitors/{id}:
 *   put:
 *     summary: Update visitor details
 *     tags: [Visitors]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               plateNumber: { type: string }
 *               visitorName: { type: string }
 *               mobileNumber: { type: string }
 *               purposeOfVisit: { type: string }
 *               notes: { type: string }
 *     responses:
 *       200:
 *         description: Visitor updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data: { $ref: '#/components/schemas/Visitor' }
 *       404:
 *         description: Visitor not found
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/visitors/{id}/exit:
 *   put:
 *     summary: Mark visitor as exited
 *     tags: [Visitors]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - exitTime
 *               - exitGate
 *             properties:
 *               exitTime:
 *                 type: string
 *                 format: date-time
 *               exitGate:
 *                 type: string
 *     responses:
 *       200:
 *         description: Visitor exited successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success: { type: boolean }
 *                 data: { $ref: '#/components/schemas/Visitor' }
 *       400:
 *         description: Bad request (e.g. already exited)
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/visitors/{id}/cancel:
 *   put:
 *     summary: Cancel visitor entry
 *     tags: [Visitors]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Visitor cancelled successfully
 *       404:
 *         description: Visitor not found
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/visitors/{id}:
 *   delete:
 *     summary: Delete visitor entry
 *     tags: [Visitors]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Visitor deleted successfully
 *       404:
 *         description: Visitor not found
 *       401:
 *         description: Unauthorized
 */
