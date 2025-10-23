import ExcelJS from "exceljs";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export default defineEventHandler(async (event) => {
  const projectSub = await prisma.subindex.findMany({
    select: { id: true, lcp_code: true },
  });

  const projectMap = new Map<string, number>();
  projectSub.forEach((p) => projectMap.set(p.lcp_code, p.id));
  const form = await readMultipartFormData(event);
  const file = form?.find((f) => f.name === "file");
  if (!file) throw createError({ statusCode: 400, statusMessage: "No file" });

  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(new Uint8Array(file.data).buffer);
  const ws = workbook.worksheets[0];

  const expenses = [];

  ws.eachRow(async (row, idx) => {
    if (idx === 1) return;

    const pep_element = row.getCell(1).value?.toString().trim();
    const description = row.getCell(3).value?.toString().trim();
    const amount = row.getCell(4).value || 0;
    const currency = row.getCell(5).value?.toString().trim() || "USD";
    const purchase_order = row.getCell(6).value?.toString().trim() || "N/A";

    const subindexId = projectMap.get(pep_element!);
    if (!subindexId) return;

    expenses.push({
      subindexId,
      description,
      amount: Number(amount),
      currency,
      purchase_order,
    });
  });

  const bd_response = await prisma.expenses.createMany({
    data: expenses,
    skipDuplicates: true,
  });

  return bd_response;
});
