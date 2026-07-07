import { FaExclamationTriangle } from 'react-icons/fa'


const AllergyBadge = ({ allergies }) => {
    if (!allergies) return null

    return (
        <span
            title={`Alergias: ${allergies}`}
            className="inline-flex items-center gap-1 bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300 px-2 py-0.5 rounded-full text-xs font-semibold border border-red-200 dark:border-red-800"
        >
            <FaExclamationTriangle size={10} />
            Alergia
        </span>
    )
}

export default AllergyBadge