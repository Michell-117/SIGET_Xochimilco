import { defineAction, ActionError } from 'astro:actions';
import { z } from 'astro:schema';
import { addDays, parseISO, setHours } from 'date-fns';
import { prisma } from '../../lib/prisma';
import { Prisma } from '../../generated/prisma/client';

prisma
export const actualizarEstatusTramite = defineAction({
  accept: 'form',
  input: z.object({
    id_tramite_registro: z.string().uuid(),
    id_status: z.coerce.number(),
    fecha_movimiento: z.string().min(1, 'La fecha de movimiento es obligatoria'),
    fecha_conteo_limite: z.string().nullable().optional().transform((val) => val || null),
    observaciones: z.string().nullable().optional().transform((val) => val || null),
  }),

  handler: async (input, context) => {
    const id_usuario_registro = context.locals.usuario?.id;

    if (!id_usuario_registro) {
      throw new ActionError({
        code: 'UNAUTHORIZED',
        message: 'No se encontró una sesión de usuario activa.',
      });
    }

    try {
      const fechaMovimiento = setHours(parseISO(input.fecha_movimiento), 12);

      const statusDestino = await prisma.status_tramite.findUnique({
        where: { id_status: input.id_status },
        select: { clave: true },
      });

      if (!statusDestino) {
        throw new ActionError({
          code: 'BAD_REQUEST',
          message: 'El estatus seleccionado no es válido.',
        });
      }

      const [nuevoHistorico, tramiteActualizado] = await prisma.$transaction([
        prisma.historico_tramite.create({
          data: {
            id_tramite_registro: input.id_tramite_registro,
            id_status: input.id_status,
            fecha_movimiento: fechaMovimiento,
            id_usuario_registro,
            fecha_conteo_limite: input.fecha_conteo_limite
              ? setHours(parseISO(input.fecha_conteo_limite), 12)
              : null,
            observaciones: input.observaciones || null,
          },
        }),

        prisma.tramites_registro.update({
          where: { id_tramite_registro: input.id_tramite_registro },
          data: {
            id_status_actual: input.id_status,
            fecha_actualizacion: new Date(),
            ...(statusDestino.clave === 'FINA' && {
              fecha_termino: fechaMovimiento,
            }),
            ...(statusDestino.clave === 'PSUB' && {
              fecha_caducidad_conteo: addDays(fechaMovimiento, 90),
            }),
          },
        }),
      ]);

      return {
        historico: nuevoHistorico,
        tramite: tramiteActualizado,
      };
    } catch (error) {
      // 1. Si ya es un ActionError que lanzamos nosotros, déjalo pasar intacto
      if (error instanceof ActionError) {
        throw error;
      }

      // 2. Errores específicos de Prisma (ej. registro no encontrado o FK inválida)
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new ActionError({
            code: 'NOT_FOUND',
            message: 'El expediente del trámite no existe o fue eliminado.',
          });
        }
        if (error.code === 'P2003') {
          throw new ActionError({
            code: 'BAD_REQUEST',
            message: 'Referencia inválida en el estatus o usuario seleccionado.',
          });
        }
      }

      // 3. Cualquier otro error inesperado (red, servidor PostgreSQL caído, etc.)
      console.error('Error al actualizar estatus del trámite:', error);
      throw new ActionError({
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Ocurrió un problema inesperado al guardar el cambio de estatus. Intenta de nuevo.',
      });
    }
  },
});