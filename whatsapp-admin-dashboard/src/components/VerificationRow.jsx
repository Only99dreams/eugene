// src/components/VerificationRow.jsx
import { format } from '../utils/formatDate';

export default function VerificationRow({ verification, getStatusColor }) {
  return (
    <tr className="hover:bg-gray-50 dark:hover:bg-gray-750">
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
        {verification.userPhoneNumber}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
        ₦{verification.extractedData.amount?.toLocaleString() || '—'}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
        {verification.extractedData.reference || '—'}
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(verification.status)}`}>
          {verification.status}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
        {format(new Date(verification.createdAt))}
      </td>
    </tr>
  );
}