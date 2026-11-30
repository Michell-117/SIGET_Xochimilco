import {actions} from 'astro:actions'

import { crearFilaTablaConsultaTramites } from "./filaTablaConsultaTramites";


const tablaTramites = document.getElementById('tbody-tramites') as HTMLTableSectionElement;
const spanContadorTramites = document.getElementById('contador-registros') as HTMLSpanElement;

import type { DatosTramite } from "./filaTablaConsultaTramites"; // Ajusta la ruta si exportaste la interface

// tablaTramites.innerHTML = tramitesMuestra
//     .map( (tramite) => crearFilaTablaConsultaTramites(tramite) )
//     .join('');

// spanContadorTramites.innerText = `${tramitesMuestra.length}`

const {data, error} = await actions.consultarTramitesRealizados()

if (error) {
    console.log(error)
}

if(data){
    // console.log(data)
    tablaTramites.innerHTML = data
    .map( (tramite) => crearFilaTablaConsultaTramites(tramite) )
    .join('');

    spanContadorTramites.innerText = `${data.length}`
}