-- CreateTable
CREATE TABLE "Project" (
    "id" SERIAL NOT NULL,
    "lcp_code" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Project_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Type" (
    "id" SERIAL NOT NULL,
    "lcp_code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "projectId" INTEGER NOT NULL,

    CONSTRAINT "Type_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Subindex" (
    "id" SERIAL NOT NULL,
    "lcp_code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "typeId" INTEGER NOT NULL,

    CONSTRAINT "Subindex_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Graph" (
    "id" SERIAL NOT NULL,
    "grafo" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "subId" INTEGER NOT NULL,

    CONSTRAINT "Graph_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Activity" (
    "id" SERIAL NOT NULL,
    "grafo" TEXT NOT NULL,
    "activity" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "graphId" INTEGER NOT NULL,

    CONSTRAINT "Activity_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Project_lcp_code_key" ON "Project"("lcp_code");

-- CreateIndex
CREATE UNIQUE INDEX "Type_lcp_code_key" ON "Type"("lcp_code");

-- CreateIndex
CREATE UNIQUE INDEX "Subindex_lcp_code_key" ON "Subindex"("lcp_code");

-- CreateIndex
CREATE UNIQUE INDEX "Graph_grafo_key" ON "Graph"("grafo");

-- CreateIndex
CREATE UNIQUE INDEX "Activity_grafo_activity_key" ON "Activity"("grafo", "activity");

-- AddForeignKey
ALTER TABLE "Type" ADD CONSTRAINT "Type_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Subindex" ADD CONSTRAINT "Subindex_typeId_fkey" FOREIGN KEY ("typeId") REFERENCES "Type"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Graph" ADD CONSTRAINT "Graph_subId_fkey" FOREIGN KEY ("subId") REFERENCES "Subindex"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Activity" ADD CONSTRAINT "Activity_graphId_fkey" FOREIGN KEY ("graphId") REFERENCES "Graph"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
