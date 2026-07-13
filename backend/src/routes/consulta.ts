import { Router } from "express"
import { consultaController } from "../controllers/ConsultaController"


import { auth } from "../middleware/auth"

const router = Router()

router.use(auth)

router.get("/", (req, res) => consultaController.listarTodasConsultas(req, res))
router.get("/paciente/:pacienteId", (req, res) => consultaController.buscarConsultasPorPaciente(req, res))
router.get("/:id", (req, res) => consultaController.buscarConsultaId(req, res))
router.post("/", (req, res) => consultaController.criarConsulta(req, res))
router.put("/:id", (req, res) => consultaController.atualizarConsulta(req, res))
router.delete("/:id", (req, res) => consultaController.deletarConsulta(req, res))

export default router