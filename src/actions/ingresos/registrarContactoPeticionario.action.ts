import {defineAction,ActionError} from 'astro:actions';
import {z} from 'astro:schema';
import { prisma } from '../../lib/prisma';

export const registrarContactoPeticionario = defineAction({

    accept: 'form',

    input: z.object({
        id_peticionario: z.string(),
        telefono_1: z.string(),
        telefono_2: z.string().nullable().optional().transform((val) => val || null),
        email: z.string(),
    }),

    handler: async ({id_peticionario,telefono_1,telefono_2,email}) => {

        // Lógica aquí
        try {
            const contactoPeticionario = await prisma.contacto.create({
                data:{
                    id_peticionario,
                    telefono_1,
                    telefono_2,
                    email
                }
            })

            return {
                success: true,
                data: contactoPeticionario
            }
            
        } catch (error: any) {
            console.error('=== Error al crear contacto ===')
            console.error(error)

            throw new ActionError({
                code: 'INTERNAL_SERVER_ERROR',
                message: error?.message || 'Error en la base de datos.'
            })
        }

    },

});