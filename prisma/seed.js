import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import logger from '../src/utils/logger.js';
import { dummyVisitors } from './dummyData.js';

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
        logger.info(`ℹAdmin user already exists: ${adminEmail}`);
    }

    // 2. Create Dummy Visitors
    logger.info('Clearing existing visitors...');
    await prisma.visitor.deleteMany();

    logger.info(`Preparing to seed ${dummyVisitors.length} visitors...`);


    for (const v of dummyVisitors) {
        // Reset time for visitDate to UTC midnight for consistency with API
        const visitorData = { ...v };
        const dateStr = new Date(v.visitDate).toISOString().split('T')[0];
        visitorData.visitDate = new Date(`${dateStr}T00:00:00.000Z`);

        await prisma.visitor.create({ data: visitorData });
    }

    logger.info(`${dummyVisitors.length} dummy visitors created.`);
}

main()
    .catch((e) => {
        logger.error(`Seeding failed: ${e.message}`, { stack: e.stack });
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
