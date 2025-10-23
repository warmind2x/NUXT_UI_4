import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export default defineEventHandler(async (event) => {
  const id = Number(event.context.params?.id);
  if (isNaN(id)) {
    throw createError({ statusCode: 400, statusMessage: "Invalid project ID" });
  }

  const project = await prisma.project.findUnique({
    where: { id },
    include: {
      types: {
        include: {
          subindexes: {
            include: {
              expenses: true,
              graphs: {
                include: {
                  activities: true,
                },
              },
            },
          },
        },
      },
    },
  });

  if (!project) {
    throw createError({ statusCode: 404, statusMessage: "Project not found" });
  }

  return project;
});
