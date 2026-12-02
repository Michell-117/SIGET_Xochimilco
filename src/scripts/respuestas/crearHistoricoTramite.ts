import {actions} from 'astro:actions'

const formulario = document.getElementById('form-cambio-status') as HTMLFormElement;

formulario.addEventListener('submit',async (e)=>{
    e.preventDefault();

    const dataFormulario = new FormData(formulario)

    const {data,error} = await actions.actualizarEstatusTramite(dataFormulario)

    if(error){
        console.log(error)
    }
    if(data){
        console.log(data)
    }
})