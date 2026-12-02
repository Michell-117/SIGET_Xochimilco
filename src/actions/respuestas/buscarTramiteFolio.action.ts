import {defineAction, ActionError} from 'astro:actions';
import {z} from 'astro:schema';
import { prisma } from '../../lib/prisma';
import { formatearSoloFecha } from '../../utils/formatearFecha';
import { formatearFechaTimestap } from '../../utils/formatearFechaTimestampz';

export const buscarTramiteFolio = defineAction({

    input: z.object({
        folio: z.string().trim().min(1, 'Ingresa un folio válido'),
    }),

    handler: async ({folio}) => {

        // Lógica aquí
        const tramite  = await prisma.tramites_registro.findUnique({
            where:{folio},
            select:{
                id_tramite_registro:true,
                folio: true,
                fecha_ingreso: true,
                fecha_compromiso: true,
                fecha_caducidad_conteo: true,
                peticionario:{
                    select:{
                        nombre_1:true,
                        nombre_2: true,
                        apellido_1: true,
                        apellido_2: true,
                    }
                },
                status_tramite:{
                    select:{
                        status_tramite: true,
                        id_status:true,
                    }
                },
                catalogo_tramites:{
                    select:{
                        nombre_tramite: true,
                        clave_tramite: true,
                    }
                },
                domicilio:{
                    select:{
                        calle: true,
                        numero_exterior: true,
                        asentamiento:{
                            select:{
                                asentamiento:true,
                                codigo_postal: true,
                                tipo_asentamiento:{
                                    select:{
                                        tipo_asentamiento:true,
                                    }
                                }
                            }
                        }
                    }
                }
            }
        })

        if (!tramite) {
            throw new ActionError({
                code:'NOT_FOUND',
                message: `No se encontró ningún trámite con el folio "${folio}".`,
            })
        }

        const nombreCompleto = [
                tramite.peticionario.nombre_1,
                tramite.peticionario.nombre_2,
                tramite.peticionario.apellido_1,
                tramite.peticionario.apellido_2,
            ].filter(Boolean).join(' ');
        
        const domicilioCompleto = `${tramite.domicilio.calle} #${tramite.domicilio.numero_exterior} ${tramite.domicilio.asentamiento.tipo_asentamiento.tipo_asentamiento} ${tramite.domicilio.asentamiento.asentamiento}, C.P. ${tramite.domicilio.asentamiento.codigo_postal}`;

        return {
            id_tramite_registro: tramite.id_tramite_registro,
            nombreCompleto,
            domicilioCompleto,
            folio: tramite.folio,
            estatusActual: tramite.status_tramite.status_tramite,
            idEstatusActual: tramite.status_tramite.id_status,
            claveTramite: tramite.catalogo_tramites.clave_tramite,
            nombreTramite: tramite.catalogo_tramites.nombre_tramite,
            compromiso: formatearSoloFecha(tramite.fecha_compromiso),
            caducidad: formatearSoloFecha(tramite.fecha_caducidad_conteo),
            ingreso: formatearFechaTimestap(tramite.fecha_ingreso),
        }

    },

});