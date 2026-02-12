import cron from "node-cron";
import prisma from "../config/prisma.js";
import logger from "../utils/logger.js";

/**
 * Automatically exit visitors who haven't checked out by the end of their visit date.
 * Runs every day at midnight (00:00).
 */
export const initCronJobs = () => {
    // 0 0 * * * means "At 00:00 every day"
    cron.schedule("0 0 * * *", async () => {
        logger.info("Running automatic visitor cleanup job...");

        try {
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            // Find visitors who entered on a previous day and are still marked as ENTERED
            const staleVisitors = await prisma.visitor.updateMany({
                where: {
                    status: "ENTERED",
                    visitDate: {
                        lt: today,
                    },
                    isDeleted: false,
                },
                data: {
                    status: "EXITED",
                    exitTime: new Date(), // Marking them as exited now (at midnight)
                    notes: "Automatically exited by system cleanup",
                },
            });

            logger.info(`Automatic cleanup completed. ${staleVisitors.count} visitors marked as EXITED.`);
        } catch (error) {
            logger.error("Error during automatic visitor cleanup:", error);
        }
    });

    logger.info("Cron jobs initialized.");
};
