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

const inputIdTramite = document.getElementById('input-id-tramite_registro') as HTMLInputElement;
const optionEstatus = document.getElementById('option-estatus') as HTMLOptionElement;
const selectEstatus = document.getElementById('id_status') as HTMLOptionElement;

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
        optionEstatus.textContent = '-- Selecciona el estatus --';
        selectEstatus.removeAttribute('disabled');
        inputIdTramite.value = data.id_tramite_registro;

        const estatusPosibles  = await actions.buscarEstatusTramite({id_status_origen:data.idEstatusActual})

        if(estatusPosibles.error){
            console.log(estatusPosibles.error)
            optionEstatus.textContent = '-- Este trámite ya concluyó su flujo --';
        }
        if(estatusPosibles.data){
            const opcionesEstatusHTML = estatusPosibles.data.map((estatus)=>{
                return `<option value="${estatus.id_status}">${estatus.status_tramite}</option>`
            }).join('');

            const opcionInicial = `<option value="" disabled selected>-- Selecciona el siguiente estatus --</option>`;
            selectEstatus.innerHTML = opcionInicial + opcionesEstatusHTML;
        }
    };
})