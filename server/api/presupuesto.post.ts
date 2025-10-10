import ExcelJS from "exceljs";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export default defineEventHandler(async (event) => {
  const projectType = await prisma.type.findMany();
  const form = await readMultipartFormData(event);
  const file = form?.find((f) => f.name === "file");
  if (!file) throw createError({ statusCode: 400, statusMessage: "No file" });

  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(new Uint8Array(file.data).buffer);
  const ws = workbook.worksheets[0];

  // Mapa acumulativo
  const budgetMap: Record<string, { cap_budget: number; exp_budget: number }> =
    {};

  ws.eachRow((row, idx) => {
    if (idx === 1) return; // Saltar encabezado

    const lcp_code = row.getCell(1).value?.toString().trim();
    const budgetValue = Number(row.getCell(5).value) || 0;

    if (!lcp_code || !lcp_code.includes("LCP")) return;

    // Inicializar si no existe
    if (!budgetMap[lcp_code]) {
      budgetMap[lcp_code] = { cap_budget: 0, exp_budget: 0 };
    }

    // Clasificar EX / CAP
    if (lcp_code.includes("EX")) {
      budgetMap[lcp_code].exp_budget += budgetValue;
    } else {
      budgetMap[lcp_code].cap_budget += budgetValue;
    }
  });

  // Generar array final
  const budgets = Object.entries(budgetMap).map(([lcp_code, values]) => ({
    lcp_code,
    ...values,
  }));

  // Actualizar la base en paralelo
  const updates = budgets.map(async (b) => {
    const type = projectType.find((t) => t.lcp_code === b.lcp_code);
    if (!type) return null;

    return prisma.type.update({
      where: { id: type.id },
      data: {
        cap_budget: b.cap_budget,
        exp_budget: b.exp_budget,
      },
    });
  });

  await Promise.all(updates);

  return { updated: budgets.length, budgets };
});
