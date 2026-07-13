import { prisma } from "../prisma/prisma"
import type { Prisma } from "../prisma/generated/prisma/client"

class PacienteRepository {
    async listarTodosPacientes(pagina?: number, limite?: number) {
        const skip = pagina && limite ? (pagina - 1) * limite : undefined

        const args: Prisma.PacienteFindManyArgs = {
            orderBy: { nome: "asc" }
        }

        if (skip !== undefined) {
            args.skip = skip
        }

        if (limite !== undefined) {
            args.take = limite
        }

        return prisma.paciente.findMany(args)
    }

    async buscarPacienteId(id: number) {
        return prisma.paciente.findUnique({
            where: { id }
        })
    }

    async buscarPacientePorCpf(cpf: string) {
        return prisma.paciente.findFirst({
            where: { cpf }
        })
    }

    async criarPaciente(dados: Prisma.PacienteCreateInput) {
        return prisma.paciente.create({ data: dados })
    }

    async atualizarPaciente(id: number, dados: Prisma.PacienteUpdateInput) {
        return prisma.paciente.update({ where: { id }, data: dados })
    }

    async deletarPaciente(id: number) {
        return prisma.paciente.delete({ where: { id } })
    }
}

export const pacienteRepository = new PacienteRepository()
export type { PacienteRepository }