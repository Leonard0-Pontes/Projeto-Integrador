"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paraData = paraData;
exports.paraHorario = paraHorario;
exports.horarioEmMinutos = horarioEmMinutos;
function paraData(data) {
    const [ano, mes, dia] = data.split('-').map(Number);
    return new Date(Date.UTC(ano, mes - 1, dia));
}
function paraHorario(horario) {
    const [hora, minuto] = horario.split(':').map(Number);
    return new Date(Date.UTC(2026, 0, 1, hora, minuto));
}
function horarioEmMinutos(horario) {
    const [hora, minuto] = horario.split(':').map(Number);
    return hora * 60 + minuto;
}
//# sourceMappingURL=funcoes-comuns.util.js.map