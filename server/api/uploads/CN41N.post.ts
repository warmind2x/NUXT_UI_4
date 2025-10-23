import ExcelJS from "exceljs";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export default defineEventHandler(async (event) => {
  const form = await readMultipartFormData(event);
  const file = form?.find((f) => f.name === "file");
  if (!file) throw createError({ statusCode: 400, statusMessage: "No file" });

  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(new Uint8Array(file.data).buffer);
  const ws = workbook.worksheets[0];

  const projects: any[] = [];
  let currentProject: any = null;
  let currentType: any = null;
  let currentSub: any = null;

  ws.eachRow((row, idx) => {
    if (idx === 1) return; // saltar header

    const level = row.getCell(2).value; // columna "Level"
    const descripcion = row.getCell(3).value; // columna "Descripcion"
    const id = row.getCell(4).value; // columna "ID"

    if (level === "00") {
      currentProject = { lcp_code: id, name: descripcion, types: [] };
      projects.push(currentProject);
    }

    if (level === "01" && currentProject) {
      currentType = { lcp_code: id, name: descripcion, subindexes: [] };
      currentProject.types.push(currentType);
    }

    if (level === "02" && currentType) {
      currentSub = { lcp_code: id, name: descripcion, graphs: [] };
      currentType.subindexes.push(currentSub);
    }

    if (level === "03" && currentSub) {
      currentSub.graphs.push({
        grafo: id,
        name: descripcion,
        activities: [],
      });
    }

    if (level === "04" && currentSub) {
      // asociar a último grafo
      const lastGraph = currentSub.graphs[currentSub.graphs.length - 1];
      const [grafo, ...rest] = id.toString().split("     ");
      if (lastGraph) {
        lastGraph.activities.push({
          description: descripcion,
          activity: rest,
          grafo: grafo,
        });
      }
    }
  });

  // Guardar en la base de datos
  async function saveProjects(projects) {
    for (const project of projects) {
      const dbProject = await prisma.project.upsert({
        where: { lcp_code: project.lcp_code },
        update: { name: project.name },
        create: {
          lcp_code: project.lcp_code,
          name: project.name,
        },
      });

      for (const type of project.types) {
        const dbType = await prisma.type.upsert({
          where: { lcp_code: type.lcp_code },
          update: { name: type.name, projectId: dbProject.id },
          create: {
            lcp_code: type.lcp_code,
            name: type.name,
            projectId: dbProject.id,
          },
        });

        for (const sub of type.subindexes) {
          const dbSub = await prisma.subindex.upsert({
            where: { lcp_code: sub.lcp_code },
            update: { name: sub.name, typeId: dbType.id },
            create: {
              lcp_code: sub.lcp_code,
              name: sub.name,
              typeId: dbType.id,
            },
          });

          for (const graph of sub.graphs) {
            const dbGraph = await prisma.graph.upsert({
              where: { grafo: graph.grafo },
              update: { name: graph.name, subId: dbSub.id },
              create: {
                grafo: graph.grafo,
                name: graph.name,
                subId: dbSub.id,
              },
            });

            for (const act of graph.activities) {
              for (const code of act.activity) {
                await prisma.activity.upsert({
                  where: {
                    grafo_activity: { grafo: act.grafo, activity: code.trim() },
                  },
                  update: { description: act.description, graphId: dbGraph.id },
                  create: {
                    grafo: act.grafo,
                    activity: code.trim(),
                    description: act.description,
                    graphId: dbGraph.id,
                  },
                });
              }
            }
          }
        }
      }
    }
  }

  return { data: saveProjects(projects) };
});
