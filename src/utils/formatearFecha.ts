import { format } from "date-fns";
import { es } from "date-fns/locale";

export const formatearSoloFecha = (fecha:Date | null | undefined) =>{
    if(!fecha) return '--';
    const fechaUTC = new Date(fecha.getTime() + fecha.getTimezoneOffset() * 6000);
    const fechaTexto = format(fechaUTC,'dd/MMM/yyyy',{locale:es}).replace('.', '');
    return fechaTexto.replace(/\/([a-z])/, (_, letra) => `/${letra.toUpperCase()}`);
}