export interface IInspections {
    id: string,
    tagEquipamento: string,
    tipo: string,
    localizacao: string,
    // capacidade: string,
    dataManutencao: Date,
    dataProximaManutencao: Date,
    responsavel: string,
    statusEquipamento: string,
    tipoManutencao: string,
    observacoes: string
}