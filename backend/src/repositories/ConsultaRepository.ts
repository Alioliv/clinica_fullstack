import { prisma } from "../prisma/prisma"
import type { Consulta, Prisma } from "../prisma/generated/prisma/client"

class ConsultaRepository {
    async listarTodasConsultas(pagina?: number, limite?: number) {
        const skip = pagina && limite ? (pagina - 1) * limite : undefined
        const take = limite ?? undefined

        return prisma.consulta.findMany({
            skip,
            take,
            include: {
                paciente: true,
                usuario: {
                    select: { id: true, nome: true, email: true }
                }
            }
        })
    }

    async buscarConsultaId(id: number) {
        return prisma.consulta.findUnique({
            where: { id },
            include: {
                paciente: true,
                usuario: {
                    select: { id: true, nome: true, email: true }
                }
            }
        })
    }

    async buscarConsultasPorPaciente(paciente_id: number) {
        return prisma.consulta.findMany({
            where: { paciente_id },
            include: {
                paciente: true,
                usuario: {
                    select: { id: true, nome: true, email: true }
                }
            }
        })
    }

    async criarConsulta(dados: Prisma.ConsultaCreateInput) {
        return prisma.consulta.create({ data: dados })
    }

    async atualizarConsulta(id: number, dados: Prisma.ConsultaUpdateInput) {
        return prisma.consulta.update({ where: { id }, data: dados })
    }

    async deletarConsulta(id: number) {
        return prisma.consulta.delete({ where: { id } })
    }
}

export const consultaRepository = new ConsultaRepository()
export type { ConsultaRepository }

