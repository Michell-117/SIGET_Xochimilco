import {defineAction, ActionError} from 'astro:actions';
import {z} from 'astro:schema';
import { prisma } from '../../lib/prisma';

export const buscarEstatusTramite = defineAction({

    input: z.object({
        id_status_origen: z.number(),
    }),

    handler: async ({id_status_origen}) => {

        // Lógica aquí
        const estatusPermetidos = await prisma.status_transiciones.findMany({
            where:{id_status_origen},
            select:{
                status_tramite_status_transiciones_id_status_destinoTostatus_tramite:{
                    select:{
                        id_status: true,
                        status_tramite:true,
                    }
                }
            }
        })

        if (estatusPermetidos.length === 0) {
            throw new ActionError({
                code: 'NOT_FOUND',
                message: 'No hay estatus permitidos',
            })
        }

        return estatusPermetidos.map((item)=>item.status_tramite_status_transiciones_id_status_destinoTostatus_tramite);
    },

});