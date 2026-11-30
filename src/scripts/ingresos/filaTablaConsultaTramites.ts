export interface DatosTramite {
    folio: string;
    estadoTramite: string;
    fechaCompromiso: string;
    fechaActualizacion: string;
    fechaCaducidad: string;
    fechaIngreso: string;
    nombrePeticionario: string;
    claveTramite: string;
    nombreTramite: string;
    domicilioTramite: string;
}

export const crearFilaTablaConsultaTramites = (dt:DatosTramite):string=>{
    return `
        <tr class="group hover:bg-orange-100/70 transition-colors">
            <td class="py-3 px-3 w-24 min-w-22 text-center font-mono font-bold text-orange-600 sticky left-0 bg-white group-hover:bg-orange-100 transition-colors border-r border-slate-200">${dt.folio}</td>
            <td class="py-3 px-4">
            <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border bg-emerald-50 text-emerald-700 border-emerald-200">${dt.estadoTramite}</span>
            </td>
            <td class="py-3 px-4 text-slate-700 font-medium">${dt.fechaCompromiso}</td>
            <td class="py-3 px-4 text-slate-500 text-xs">${dt.fechaActualizacion}</td>
            <td class="py-3 px-4 text-slate-700">${dt.fechaCaducidad}</td>
            <td class="py-3 px-4 text-slate-700">${dt.fechaIngreso}</td>
            <td class="py-3 px-4 text-slate-900 font-medium">${dt.nombrePeticionario}</td>
            <td class="py-3 px-4 font-mono text-xs text-slate-600">${dt.claveTramite}</td>
            <td class="py-3 px-4 text-slate-700 max-w-sm truncate" title="">${dt.nombreTramite}</td>
            <td class="py-3 px-4 text-slate-500 max-w-sm truncate" title="">${dt.domicilioTramite}</td>
        </tr>
    `;
}