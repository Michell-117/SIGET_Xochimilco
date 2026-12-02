import {actions} from 'astro:actions';

const inputCurp = document.getElementById('input-buscar-curp') as HTMLInputElement;
const btnBuscarCurp = document.getElementById('btn-buscar-curp') as HTMLButtonElement;
const pNombreCompleto = document.getElementById('detalle-nombre-completo') as HTMLParagraphElement;
const pTipoPersona = document.getElementById('detalle-tipo-persona') as HTMLParagraphElement;
const pCurp = document.getElementById('detalle-curp') as HTMLParagraphElement;
const pFechaRegistro = document.getElementById('detalle-fecha-registro') as HTMLParagraphElement;
const pTipoIdentificacion = document.getElementById('detalle-tipo-identificacion') as HTMLParagraphElement;
const pNumeroIdentificacion = document.getElementById('detalle-numero-identificacion') as HTMLParagraphElement;
const pNacionaildad = document.getElementById('detalle-nacionalidad') as HTMLParagraphElement;
const pGenero = document.getElementById('detalle-genero') as HTMLParagraphElement;
const inputIdPeticionario = document.getElementById('input-id-peticionario') as HTMLInputElement;

const formContactoPeticionario = document.getElementById('form-contacto-peticionario') as HTMLFormElement
const modalExito =document.getElementById('modal-exito-contacto-peticionario') as HTMLDivElement;
const pNombrePeticionario = document.getElementById('peticionarioContacto') as HTMLParagraphElement;
const pContactoPEticionario = document.getElementById('contactoPeticionario') as HTMLParagraphElement;
const modalError = document.getElementById('error-envio') as HTMLDivElement;

const btnLimpiarFormulario =document.getElementById('btn-limpiar-formulario') as HTMLButtonElement;

btnBuscarCurp.addEventListener('click', async ()=>{

    if(inputCurp.value.length < 18){
        inputCurp.focus()
    }
    const curp = inputCurp.value.toUpperCase()
    const {data, error} = await actions.conultarPeticionarioDomicilioCurp({curp})

    if(error) console.log(error);

    if(data){
        console.log(data)
        pNombreCompleto.textContent = data.nombreCompleto;
        pTipoPersona.textContent = data.persona;
        pCurp.textContent = data.curp ?? '-- sin curp --' ;
        pFechaRegistro.textContent = data.fechaRegistro;
        pTipoIdentificacion.textContent =data.identificacion;
        pNumeroIdentificacion.textContent = data.numeroIdentificacion;
        pNacionaildad.textContent = data.nacionalidad;
        pGenero.textContent = data.genero;
        inputIdPeticionario.value = data.id;
        pNombrePeticionario.textContent = data.nombreCompleto;
    }
})

formContactoPeticionario. addEventListener('submit', async (e)=>{
    e.preventDefault()
    console.log('Contacto')

    const dataForm = new FormData(formContactoPeticionario)

    const {data,error} = await actions.registrarContactoPeticionario(dataForm)

    if(error){
        console.log(error)
        modalError.classList.remove('hidden');
    }
    if(data){
        console.log(data.success)
        console.log(data.data)
    
        pContactoPEticionario.textContent = `Teléfono: ${data.data.telefono_1}, Email: ${data.data.email}`
        modalExito.classList.remove('hidden');
    }

}) 

btnLimpiarFormulario.addEventListener('click', ()=>{
    location.reload();
})