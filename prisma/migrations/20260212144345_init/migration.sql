-- CreateEnum
CREATE TYPE "VisitorStatus" AS ENUM ('ENTERED', 'EXITED', 'CANCELLED');

-- CreateTable
CREATE TABLE "User" (
    "id" SERIAL NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Visitor" (
    "id" SERIAL NOT NULL,
    "plateNumber" TEXT NOT NULL,
    "visitDate" TIMESTAMP(3) NOT NULL,
    "entryTime" TIMESTAMP(3) NOT NULL,
    "entryGate" TEXT NOT NULL,
    "visitorName" TEXT NOT NULL,
    "mobileNumber" TEXT NOT NULL,
    "purposeOfVisit" TEXT NOT NULL,
    "vehicleType" TEXT,
    "status" "VisitorStatus" NOT NULL DEFAULT 'ENTERED',
    "notes" TEXT,
    "exitTime" TIMESTAMP(3),
    "exitGate" TEXT,
    "isDeleted" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Visitor_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "Visitor_plateNumber_idx" ON "Visitor"("plateNumber");

-- CreateIndex
CREATE INDEX "Visitor_visitDate_idx" ON "Visitor"("visitDate");

-- CreateIndex
CREATE INDEX "Visitor_entryGate_idx" ON "Visitor"("entryGate");
