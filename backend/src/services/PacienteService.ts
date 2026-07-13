import type { Prisma } from "../prisma/generated/prisma/client"
import { pacienteRepository } from "../repositories/PacienteRepository"

class PacienteService {
    constructor(private readonly repository: typeof pacienteRepository) {}

    async listarTodosPacientes(pagina?: number, limite?: number) {
        return this.repository.listarTodosPacientes(pagina, limite)
    }

    async buscarPacienteId(id: number) {
        const paciente = await this.repository.buscarPacienteId(id)
        if (!paciente) throw new Error("Paciente não encontrado")
        return paciente
    }

    async criarPaciente(dados: Prisma.PacienteCreateInput) {
        const existente = await this.repository.buscarPacientePorCpf(dados.cpf)
        if (existente) throw new Error("Já existe um paciente cadastrado com esse CPF")
        return this.repository.criarPaciente(dados)
    }

    async atualizarPaciente(id: number, dados: Prisma.PacienteUpdateInput) {
        await this.buscarPacienteId(id) // valida existência
        return this.repository.atualizarPaciente(id, dados)
    }

    async deletarPaciente(id: number) {
        await this.buscarPacienteId(id) // valida existência
        return this.repository.deletarPaciente(id)
    }
}

export const pacienteService = new PacienteService(pacienteRepository)
export type { PacienteService }