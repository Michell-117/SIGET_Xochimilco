import { defineAction,ActionError} from 'astro:actions';
import {z} from 'astro:schema';
import { prisma } from '../../lib/prisma';
import { formatearFechaTimestap } from '../../utils/formatearFechaTimestampz';

export const conultarPeticionarioDomicilioCurp = defineAction({

    input: z.object({
        curp: z.string({message: 'CURP (18 caracteres)'}).min(18),
    }),

    handler: async ({curp}) => {

        // Lógica aquí
        const peticionario = await prisma.peticionario.findUnique({
            where:{curp},
            select:{
                id_peticionario: true,
                nombre_1: true,
                nombre_2: true,
                apellido_1: true,
                apellido_2: true,
                curp: true,
                numero_identificacion: true,
                fecha_creacion: true,
                tipo_identificacion:{
                    select:{
                        tipo_identificacion: true,
                    }
                },
                nacionalidades:{
                    select:{
                        nacionalidad: true,
                    }
                },
                generos:{
                    select:{
                        genero: true,
                    }
                },
                tipo_persona:{
                    select:{
                        tipo_persona: true,
                    }
                }
            }
        });

        if(!peticionario){
            throw new ActionError({
                code:'NOT_FOUND',
                message: 'Peticionario no encontrado',
            })
        }

        const nombreCompleto = [
                peticionario.nombre_1,
                peticionario.nombre_2,
                peticionario.apellido_1,
                peticionario.apellido_2,
            ].filter(Boolean).join(' ');
        
        return {
            nombreCompleto,
            curp: peticionario.curp,
            persona: peticionario.tipo_persona.tipo_persona,
            fechaRegistro: formatearFechaTimestap(peticionario.fecha_creacion),
            identificacion: peticionario.tipo_identificacion.tipo_identificacion,
            numeroIdentificacion: peticionario.numero_identificacion,
            nacionalidad: peticionario.nacionalidades.nacionalidad,
            genero: peticionario.generos.genero,
            id: peticionario.id_peticionario,
        }
    },

});
