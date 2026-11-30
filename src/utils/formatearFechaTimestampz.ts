import { format } from "date-fns";
import { es } from "date-fns/locale";


export const formatearFechaTimestap = (fecha: Date | null | undefined): string =>{

    if(!fecha) return '_';
    const fechaTexto = format(fecha, 'dd/MMM/yyyy',{ locale:es}). replace('.', '');

    return fechaTexto. replace(/\/([a-z])/, (_, letra) => `/${letra.toUpperCase()}`);
}