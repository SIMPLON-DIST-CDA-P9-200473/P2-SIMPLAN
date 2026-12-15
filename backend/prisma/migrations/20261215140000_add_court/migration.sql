-- CreateEnum
CREATE TYPE "CourtStatus" AS ENUM ('open', 'closed', 'exceptional_closure');

-- CreateTable
CREATE TABLE "court" (
    "court_id" UUID NOT NULL,
    "name" VARCHAR(50) NOT NULL,
    "capacity" SMALLINT NOT NULL,
    "type" VARCHAR(25) NOT NULL,
    "status_court" "CourtStatus" NOT NULL DEFAULT 'open',
    "address" VARCHAR(100) NOT NULL,

    CONSTRAINT "court_pkey" PRIMARY KEY ("court_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "court_name_key" ON "court"("name");

-- AddForeignKey
ALTER TABLE "RESERVATION" ADD CONSTRAINT "RESERVATION_court_id_fkey" FOREIGN KEY ("court_id") REFERENCES "court"("court_id") ON DELETE RESTRICT ON UPDATE CASCADE;

