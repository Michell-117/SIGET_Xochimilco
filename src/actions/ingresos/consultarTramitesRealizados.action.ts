import {defineAction,ActionError} from 'astro:actions';
import { prisma } from '../../lib/prisma';
import { formatearSoloFecha } from '../../utils/formatearFecha';
import { formatearFechaTimestap } from '../../utils/formatearFechaTimestampz';
import type { DatosTramite } from '../../scripts/ingresos/filaTablaConsultaTramites';

export const consultarTramitesRealizados = defineAction({

    handler: async () => {

        // Lógica aquí  
        const todosTramites = await prisma.tramites_registro.findMany({
            select:{
                folio: true,
                fecha_ingreso: true,
                fecha_compromiso: true,
                fecha_caducidad_conteo: true,
                fecha_actualizacion: true,
                catalogo_tramites:{
                    select:{
                        clave_tramite: true,
                        nombre_tramite:true,
                    }
                },
                peticionario:{
                    select:{
                        nombre_1: true,
                        nombre_2: true,
                        apellido_1: true,
                        apellido_2: true,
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
                },status_tramite:{
                    select:{
                        status_tramite:true
                    }
                }

            },
            orderBy:{fecha_ingreso: 'desc'}
        })

        if(todosTramites.length === 0){
            throw new ActionError({
                code:'NOT_FOUND',
                message:'No hay tramites registrados'
            })
        }

        const tramitesFormateado: DatosTramite[] = todosTramites.map( (t)=>{
            const nombreCompleto = [
                t.peticionario.nombre_1,
                t.peticionario.nombre_2,
                t.peticionario.apellido_1,
                t.peticionario.apellido_2,
            ].filter(Boolean).join(' ');

            const domicilioCompleto = `${t.domicilio.calle} #${t.domicilio.numero_exterior} ${t.domicilio.asentamiento.tipo_asentamiento.tipo_asentamiento} ${t.domicilio.asentamiento.asentamiento}, C.P. ${t.domicilio.asentamiento.codigo_postal}`;

            return{
                folio: t.folio,
                estadoTramite: t.status_tramite.status_tramite,
                fechaCompromiso: formatearSoloFecha(t.fecha_compromiso),
                fechaActualizacion: formatearFechaTimestap(t.fecha_actualizacion),
                fechaCaducidad: formatearSoloFecha(t.fecha_caducidad_conteo),
                fechaIngreso: formatearFechaTimestap(t.fecha_ingreso),
                nombrePeticionario: nombreCompleto,
                claveTramite: t.catalogo_tramites.clave_tramite,
                nombreTramite: t.catalogo_tramites.nombre_tramite,
                domicilioTramite: domicilioCompleto,
            }
        });

        return tramitesFormateado;
        
    },

});