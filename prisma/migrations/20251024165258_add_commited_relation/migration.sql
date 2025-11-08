-- CreateTable
CREATE TABLE "Commited" (
    "id" SERIAL NOT NULL,
    "pepElementId" INTEGER NOT NULL,
    "description" TEXT NOT NULL,
    "purchase_order" TEXT NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "currency" TEXT NOT NULL,

    CONSTRAINT "Commited_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Commited" ADD CONSTRAINT "Commited_pepElementId_fkey" FOREIGN KEY ("pepElementId") REFERENCES "Subindex"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
