CREATE UNIQUE INDEX "idx_unique_active_entry" ON "Visitor"("plateNumber", "visitDate") 
WHERE "status" = 'ENTERED' AND "isDeleted" = false;