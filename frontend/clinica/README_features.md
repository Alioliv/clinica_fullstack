# Clínica+ — Features Desenvolvidas

## 🛠️ Ferramentas Utilizadas

- **React + Vite** — front-end da aplicação
- **Tailwind CSS v4** — estilização e dark mode (`@custom-variant`)
- **Axios** — chamadas HTTP para a API
- **json-server** — API simulada (`db.json`)
- **react-icons** — ícones (sol/lua, menu, etc.)
- **react-toastify** — notificações de sucesso/erro
- **Claude (Anthropic)** — apoio de IA para gerar e validar o código

---

## 1️ Busca Avançada

**Onde:** `src/components/MedicalRecordList/index.jsx`

Adiciona um painel de filtros (oculto por padrão, some ou volta ao clicar em "Busca avançada") que filtra a lista de pacientes por **convênio**, **alergias** e **telefone** ao mesmo tempo. Campo vazio não restringe a busca.

---

## 2️ Ordenação por Data

**Onde:** `src/components/PatientDetails/index.jsx`

Adiciona um botão em cada seção (Consultas e Exames) para alternar a ordem entre mais recente → mais antigo e vice-versa. Como as datas são salvas como texto (`"DD-MM-YYYY"`), foi criada uma função para convertê-las antes de ordenar.

---

## 3️ Dark Mode

**Onde:** `src/contexts/ThemeContext.jsx` (novo) · `index.css` · `main.jsx` · `SideMenu` · `DashboardLayout` · `MedicalRecordList` · `PatientDetails`

Um contexto novo (`ThemeContext`) controla o tema da aplicação, salva a escolha no navegador e aplica a classe `dark` no `<html>`. O botão de troca (ícone sol/lua) fica no menu lateral, ao lado do "Sair".

---

## 4️ Feature Nova: Indicador de Alergias em Destaque

**Onde:** `src/components/AllergyBadge/index.jsx` (novo) · `MedicalRecordList` · `PatientsList`

Antes, a alergia do paciente só aparecia como texto simples dentro do prontuário (`PatientDetails`). Foi criado um componente reutilizável (`AllergyBadge`) que exibe um selo vermelho de alerta com ícone, já **na listagem** — ao lado do nome do paciente em `MedicalRecordList` e em `PatientsList` (lista rápida do Dashboard). Se o paciente não tem alergia registrada, o badge simplesmente não aparece. Passar o mouse sobre o badge mostra a alergia completa via tooltip.