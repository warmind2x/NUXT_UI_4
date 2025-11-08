/*
  Warnings:

  - A unique constraint covering the columns `[description,pepElementId,purchase_order]` on the table `Commited` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[description,subindexId,purchase_order,amount]` on the table `Expenses` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Commited_description_pepElementId_purchase_order_key" ON "Commited"("description", "pepElementId", "purchase_order");

-- CreateIndex
CREATE UNIQUE INDEX "Expenses_description_subindexId_purchase_order_amount_key" ON "Expenses"("description", "subindexId", "purchase_order", "amount");
