import {actions} from 'astro:actions'

const botonBuscarFolio = document.getElementById('btn-buscar-folio') as HTMLButtonElement;
const inputFolio = document.getElementById('input-buscar-folio') as HTMLInputElement;
const spanFolioLocalizado = document.getElementById('span-folio-localizado') as HTMLSpanElement;
const spanEstatusActual = document.getElementById('detalle-status-actual') as HTMLSpanElement;
const pDetalleFolio = document.getElementById('detalle-folio') as HTMLParagraphElement;
const pDetalleClave = document.getElementById('detalle-clave') as HTMLParagraphElement;
const pNombreTramite = document.getElementById('detalle-nombre-tramite') as HTMLParagraphElement;
const pNombrePeticionario = document.getElementById('detalle-peticionario') as HTMLParagraphElement;
const pDomicilioPeticionario = document.getElementById('detalle-domicilio') as HTMLParagraphElement;
const pIngreso = document.getElementById('detalle-fecha-ingreso') as HTMLParagraphElement;
const pCompromiso = document.getElementById('detalle-fecha-compromiso') as HTMLParagraphElement;
const pCaducidad = document.getElementById('detalle-fecha-caducidad') as HTMLParagraphElement;

botonBuscarFolio.addEventListener('click', async (e)=>{
    e.preventDefault();
    console.log('Hola desde el boton folio')

    const folio = inputFolio.value

    const {data,error} = await actions.buscarTramiteFolio({folio})
    if(error){
        console.log(error)
    }
    if(data){
        console.log(data);
        spanFolioLocalizado.innerText = data.folio;
        spanEstatusActual.innerText = data.estatusActual;
        pDetalleFolio.innerText = data.folio;
        pDetalleClave.innerText = data.claveTramite;
        pNombreTramite.innerText = data.nombreTramite;
        pNombrePeticionario.innerText = data.nombreCompleto;
        pDomicilioPeticionario.innerText = data.domicilioCompleto;
        pCompromiso.innerText = data.compromiso;
        pIngreso.innerText = data.ingreso;
        pCaducidad.innerText = data.caducidad;
    };
})