import React, { useState, useEffect } from "react";
import { Link } from "react-router";
import axios from "axios";
import AllergyBadge from "../AllergyBadge";

const MedicalRecordList = () => {
  const [patients, setPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Feature: Sistema de busca avançada (convênio, alergias, telefone)
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [advancedFilters, setAdvancedFilters] = useState({
    healthInsurance: "",
    allergies: "",
    phone: "",
  });

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await axios.get("http://localhost:3000/patients");
        setPatients(response.data);
      } catch (error) {
        console.error("Erro ao obter dados dos pacientes:", error);
      }
    };

    fetchPatients();
  }, []);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  // atualiza um campo específico do filtro avançado
  const handleAdvancedChange = (event) => {
    const { name, value } = event.target;
    setAdvancedFilters((prev) => ({ ...prev, [name]: value }));
  };

  const limparFiltrosAvancados = () => {
    setAdvancedFilters({ healthInsurance: "", allergies: "", phone: "" });
  };

  // A busca simples (nome/registro) continua funcionando normalmente.
  // Os 3 campos avançados (convênio, alergias, telefone) são aplicados
  // em conjunto: só entra na lista quem atende a TODOS os filtros
  // preenchidos (filtro vazio = não restringe aquele campo).
  const filteredPatients = patients.filter((patient) => {
    const matchSimples =
      patient.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.id.toString().includes(searchTerm);

    const matchConvenio = advancedFilters.healthInsurance
      ? (patient.healthInsurance || "")
          .toLowerCase()
          .includes(advancedFilters.healthInsurance.toLowerCase())
      : true;

    const matchAlergias = advancedFilters.allergies
      ? (patient.allergies || "")
          .toLowerCase()
          .includes(advancedFilters.allergies.toLowerCase())
      : true;

    const matchTelefone = advancedFilters.phone
      ? (patient.phone || "").includes(advancedFilters.phone)
      : true;

    return matchSimples && matchConvenio && matchAlergias && matchTelefone;
  });

  return (
    <section className="p-6 bg-gray-50 dark:bg-gray-900 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-100">
        Listagem de Prontuários
      </h2>

      {/* Campo de busca simples */}
      <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <label htmlFor="search" className="text-gray-700 dark:text-gray-300 font-medium">
          Buscar Paciente:
        </label>
        <input
          type="text"
          id="search"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Digite o nome ou identificador"
          className="w-full sm:w-1/2 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-600 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-100"
        />
      </div>

      {/* Feature: Sistema de busca avançada (convênio, alergias, telefone) */}
      <div className="mb-6">
        <button
          type="button"
          onClick={() => setShowAdvanced((prev) => !prev)}
          className="text-cyan-700 dark:text-cyan-400 font-semibold hover:underline cursor-pointer"
        >
          {showAdvanced ? "Ocultar busca avançada ▲" : "Busca avançada ▼"}
        </button>

        {showAdvanced && (
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white dark:bg-gray-800 p-4 rounded-lg border dark:border-gray-700">
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
                Convênio
              </label>
              <input
                type="text"
                name="healthInsurance"
                value={advancedFilters.healthInsurance}
                onChange={handleAdvancedChange}
                placeholder="Ex: Unimed"
                className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-600 dark:bg-gray-900 dark:border-gray-700 dark:text-gray-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
                Alergias
              </label>
              <input
                type="text"
                name="allergies"
                value={advancedFilters.allergies}
                onChange={handleAdvancedChange}
                placeholder="Ex: Dipirona"
                className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-600 dark:bg-gray-900 dark:border-gray-700 dark:text-gray-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
                Telefone
              </label>
              <input
                type="text"
                name="phone"
                value={advancedFilters.phone}
                onChange={handleAdvancedChange}
                placeholder="Ex: (48) 9999-9999"
                className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-600 dark:bg-gray-900 dark:border-gray-700 dark:text-gray-100"
              />
            </div>
            <div className="sm:col-span-3 flex justify-end">
              <button
                type="button"
                onClick={limparFiltrosAvancados}
                className="px-4 py-2 bg-gray-300 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-400 dark:hover:bg-gray-600 transition"
              >
                Limpar filtros
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Lista de pacientes */}
      <ul className="space-y-4">
        {filteredPatients.length > 0 ? (
          filteredPatients.map((patient) => (
            <li
              key={patient.id}
              className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border dark:border-gray-700 hover:shadow-md transition-shadow"
            >
              <p className="text-sm text-gray-500 dark:text-gray-400">
                <strong className="text-gray-700 dark:text-gray-300">Registro:</strong> {patient.id}
              </p>
              <p className="text-gray-700 dark:text-gray-200 flex items-center gap-2 flex-wrap">
                <strong>Nome:</strong> {patient.fullName}
                {/* Feature nova: Indicador de alergias em destaque */}
                <AllergyBadge allergies={patient.allergies} />
              </p>
              <p className="text-gray-700 dark:text-gray-200">
                <strong>Convênio:</strong> {patient.healthInsurance || "-"}
              </p>
              <p className="text-gray-700 dark:text-gray-200">
                <strong>Alergias:</strong> {patient.allergies || "Nenhuma registrada"}
              </p>
              <Link
                to={`/paciente/${patient.id}`}
                className="inline-block mt-2 text-cyan-700 dark:text-cyan-400 font-semibold hover:underline"
              >
                Ver detalhes
              </Link>
            </li>
          ))
        ) : (
          <p className="text-gray-600 dark:text-gray-400">Nenhum paciente encontrado.</p>
        )}
      </ul>
    </section>
  );
};

export default MedicalRecordList;