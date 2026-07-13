import type { Request, Response } from "express"
import { pacienteService } from "../services/PacienteService"

// converte o payload do formulário (camelCase + address aninhado)
// para o formato flat em português do Prisma
function mapFormParaPaciente(body: any) {
    const address = body.address ?? {}

    return {
        nome: body.fullName,
        sexo: body.gender,
        data_nascimento: body.birthdate ? new Date(body.birthdate) : undefined,
        cpf: body.cpf,
        rg: body.rg,
        estado_civil: body.maritalStatus,
        telefone: body.phone,
        email: body.email,
        naturalidade: body.birthplace,
        responsavel: body.responsavel,
        contato_emergencia: body.emergencyContact,
        alergias: body.allergies,
        cuidados_especiais: body.specialCare,
        convenio: body.healthInsurance,
        numero_convenio: body.insuranceNumber,
        validade_convenio: body.insuranceValidity ? new Date(body.insuranceValidity) : undefined,
        cep: address.cep,
        rua: address.street,
        numero: address.number,
        complemento: address.complement,
        bairro: address.neighborhood,
        cidade: address.city,
        estado: address.state,
        referencia: address.reference,
    }
}

class PacienteController {
    async listarTodosPacientes(req: Request, res: Response) {
        try {
            const pagina = req.query.pagina ? Number(req.query.pagina) : undefined
            const limite = req.query.limite ? Number(req.query.limite) : undefined

            const pacientes = await pacienteService.listarTodosPacientes(pagina, limite)
            return res.status(200).json(pacientes)
        } catch (error) {
            console.log(error)
            return res.status(404).json({ error })
        }
    }

    async buscarPacienteId(req: Request, res: Response) {
        try {
            const id = Number(req.params.id)
            const paciente = await pacienteService.buscarPacienteId(id)
            return res.status(200).json(paciente)
        } catch (error) {
            console.log(error)
            return res.status(404).json({ error })
        }
    }

    async criarPaciente(req: Request, res: Response) {
        try {
            const dados = mapFormParaPaciente(req.body)
            const pacienteCriado = await pacienteService.criarPaciente(dados as any)
            return res.status(201).json(pacienteCriado)
        } catch (error: any) {
            console.log(error)
            return res.status(400).json({ error: error.message ?? error })
        }
    }

    async atualizarPaciente(req: Request, res: Response) {
        try {
            const id = Number(req.params.id)
            const dados = mapFormParaPaciente(req.body)
            const pacienteAtualizado = await pacienteService.atualizarPaciente(id, dados as any)
            return res.status(200).json(pacienteAtualizado)
        } catch (error: any) {
            console.log(error)
            return res.status(404).json({ error: error.message ?? error })
        }
    }

    async deletarPaciente(req: Request, res: Response) {
        try {
            const id = Number(req.params.id)
            const paciente = await pacienteService.deletarPaciente(id)
            return res.status(200).json({
                mensagem: "Paciente deletado com sucesso!",
                data: paciente
            })
        } catch (error) {
            console.log(error)
            return res.status(404).json({ error })
        }
    }
}

export const pacienteController = new PacienteController()