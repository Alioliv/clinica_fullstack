import { Router } from "express"
import { pacienteController } from "../controllers/PacienteController"

export const pacienteRouter = Router()

pacienteRouter.get("/pacientes", (req, res) => pacienteController.listarTodosPacientes(req, res))
pacienteRouter.get("/pacientes/:id", (req, res) => pacienteController.buscarPacienteId(req, res))
pacienteRouter.post("/pacientes", (req, res) => pacienteController.criarPaciente(req, res))
pacienteRouter.put("/pacientes/:id", (req, res) => pacienteController.atualizarPaciente(req, res))
pacienteRouter.delete("/pacientes/:id", (req, res) => pacienteController.deletarPaciente(req, res))