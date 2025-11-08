import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export default defineEventHandler(async (event) => {
  try {
    // 1️⃣ Obtener el ID desde la URL
    const id = Number(event.context.params?.id);

    if (!id || isNaN(id)) {
      throw createError({
        statusCode: 400,
        statusMessage: "ID inválido",
      });
    }

    // 2️⃣ Leer el cuerpo de la petición (campos a actualizar)
    const body = await readBody(event);

    // Validar que venga el userId
    if (!body.userId) {
      throw createError({
        statusCode: 400,
        statusMessage: "Falta userId",
      });
    }

    // 3️⃣ Actualizar parcialmente el proyecto
    const updatedProject = await prisma.project.update({
      where: { id },
      data: {
        ...body, // actualiza solo los campos enviados
      },
    });

    // 4️⃣ Retornar el proyecto actualizado
    return {
      success: true,
      message: "Proyecto actualizado correctamente",
      data: updatedProject,
    };
  } catch (error: any) {
    console.error(error);
    throw createError({
      statusCode: 500,
      statusMessage: error.message || "Error al actualizar proyecto",
    });
  }
});
