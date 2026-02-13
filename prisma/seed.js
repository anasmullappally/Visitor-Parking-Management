import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import logger from '../src/utils/logger.js';

const prisma = new PrismaClient();

async function main() {
    logger.info('Seeding database...');

    // 1. Create Admin User
    const adminEmail = 'admin@visitor.com';
    const adminPassword = 'Password123';

    const existingUser = await prisma.user.findUnique({
        where: { email: adminEmail }
    });

    if (!existingUser) {
        const hashedPassword = await bcrypt.hash(adminPassword, 10);
        await prisma.user.create({
            data: {
                email: adminEmail,
                password: hashedPassword
            }
        });
        logger.info(`Admin user created: ${adminEmail} / ${adminPassword}`);
    } else {
        logger.info(`Admin user already exists: ${adminEmail}`);
    }

    // 2. Create Dummy Visitors
    const today = new Date();
    const visitors = [
        {
            visitorName: 'John Doe',
            mobileNumber: '9876543210',
            plateNumber: 'KA01AB1234',
            visitDate: today,
            entryTime: new Date(today.setHours(9, 0, 0, 0)),
            entryGate: 'Main Gate',
            purposeOfVisit: 'Maintenance',
            vehicleType: '4-WHEELER',
            status: 'ENTERED'
        },
        {
            visitorName: 'Jane Smith',
            mobileNumber: '9123456789',
            plateNumber: 'MH02CD5678',
            visitDate: today,
            entryTime: new Date(today.setHours(10, 30, 0, 0)),
            entryGate: 'Back Gate',
            purposeOfVisit: 'Meeting',
            vehicleType: '2-WHEELER',
            status: 'EXITED',
            exitTime: new Date(today.setHours(12, 0, 0, 0)),
            exitGate: 'Main Gate'
        },
        {
            visitorName: 'Robert Wilson',
            mobileNumber: '8877665544',
            plateNumber: 'DL03EF9012',
            visitDate: today,
            entryTime: new Date(today.setHours(14, 0, 0, 0)),
            entryGate: 'Main Gate',
            purposeOfVisit: 'Delivery',
            vehicleType: 'COMMERCIAL',
            status: 'CANCELLED',
            notes: 'Security clearance failed'
        },
        {
            visitorName: 'Alice Brown',
            mobileNumber: '7766554433',
            plateNumber: 'TS04GH3456',
            visitDate: today,
            entryTime: new Date(today.setHours(16, 15, 0, 0)),
            entryGate: 'West Gate',
            purposeOfVisit: 'Interview',
            vehicleType: '4-WHEELER',
            status: 'ENTERED'
        }
    ];

    for (const v of visitors) {
        // Reset time for visitDate to UTC midnight for consistency with API
        const visitorData = { ...v };
        const dateStr = new Date(v.visitDate).toISOString().split('T')[0];
        visitorData.visitDate = new Date(`${dateStr}T00:00:00.000Z`);

        await prisma.visitor.create({ data: visitorData });

    }


    logger.info(`${visitors.length} dummy visitors created.`);
}

main()
    .catch((e) => {
        logger.error(`Seeding failed: ${e.message}`, { stack: e.stack });
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
