-- CreateTable
CREATE TABLE "Expenses" (
    "id" SERIAL NOT NULL,
    "pep_element" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "currency" TEXT NOT NULL,
    "purchase_order" TEXT NOT NULL,
    "subindexId" INTEGER NOT NULL,

    CONSTRAINT "Expenses_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Expenses" ADD CONSTRAINT "Expenses_subindexId_fkey" FOREIGN KEY ("subindexId") REFERENCES "Subindex"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
