/*
  Warnings:

  - You are about to drop the `Note` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "Note";

-- CreateTable
CREATE TABLE "Users" (
    "id" UUID NOT NULL,
    "username" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "last_name" TEXT NOT NULL,
    "first_name" TEXT NOT NULL,
    "phone" TEXT,
    "verificationDate" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "roleId" UUID NOT NULL,

    CONSTRAINT "Users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "role" (
    "id" UUID NOT NULL,
    "role_name" TEXT NOT NULL,

    CONSTRAINT "role_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RESERVATION" (
    "reservation_id" UUID NOT NULL,
    "code" VARCHAR(50) NOT NULL,
    "startDatetime" TIMESTAMP(6) NOT NULL,
    "endDatetime" TIMESTAMP(6) NOT NULL,
    "partySize" SMALLINT NOT NULL,
    "createdAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "user_id" UUID NOT NULL,
    "court_id" UUID NOT NULL,
    "status_id" INTEGER NOT NULL,

    CONSTRAINT "RESERVATION_pkey" PRIMARY KEY ("reservation_id")
);

-- CreateTable
CREATE TABLE "RESERVATION_STATUS" (
    "status_id" SERIAL NOT NULL,
    "statusName" VARCHAR(20) NOT NULL,

    CONSTRAINT "RESERVATION_STATUS_pkey" PRIMARY KEY ("status_id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Users_username_key" ON "Users"("username");

-- CreateIndex
CREATE UNIQUE INDEX "Users_email_key" ON "Users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Users_phone_key" ON "Users"("phone");

-- CreateIndex
CREATE UNIQUE INDEX "role_role_name_key" ON "role"("role_name");

-- CreateIndex
CREATE UNIQUE INDEX "RESERVATION_code_key" ON "RESERVATION"("code");

-- CreateIndex
CREATE UNIQUE INDEX "RESERVATION_STATUS_statusName_key" ON "RESERVATION_STATUS"("statusName");

-- AddForeignKey
ALTER TABLE "Users" ADD CONSTRAINT "Users_roleId_fkey" FOREIGN KEY ("roleId") REFERENCES "role"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RESERVATION" ADD CONSTRAINT "RESERVATION_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "Users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RESERVATION" ADD CONSTRAINT "RESERVATION_status_id_fkey" FOREIGN KEY ("status_id") REFERENCES "RESERVATION_STATUS"("status_id") ON DELETE RESTRICT ON UPDATE CASCADE;
