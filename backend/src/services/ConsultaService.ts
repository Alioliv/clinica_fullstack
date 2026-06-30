import type { Consulta, Prisma } from "../prisma/generated/prisma/client"
import { consultaRepository } from "../repositories/ConsultaRepository"

class ConsultaService {
   constructor(private readonly repository: typeof consultaRepository) {}

    async listarTodasConsultas(pagina?: number, limite?: number) {
        return this.repository.listarTodasConsultas(pagina, limite)
    }

    async buscarConsultaId(id: number) {
        const consulta = await this.repository.buscarConsultaId(id)
        if (!consulta) throw new Error("Consulta não encontrada")
        return consulta
    }

    async buscarConsultasPorPaciente(paciente_id: number) {
        return this.repository.buscarConsultasPorPaciente(paciente_id)
    }

    async criarConsulta(dados: Prisma.ConsultaCreateInput) {
        return this.repository.criarConsulta(dados)
    }

    async atualizarConsulta(id: number, dados: Prisma.ConsultaUpdateInput) {
        await this.buscarConsultaId(id) // valida existência
        return this.repository.atualizarConsulta(id, dados)
    }

    async deletarConsulta(id: number) {
        await this.buscarConsultaId(id) // valida existência
        return this.repository.deletarConsulta(id)
    }
}

export const consultaService = new ConsultaService(consultaRepository)
export type { ConsultaService }