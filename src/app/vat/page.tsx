'use client';

import { useState } from 'react';
import VatList from '../../components/vat/VatList';
import VatForm from '../../components/vat/VatForm';
import DefaultVatDisplay from '../../components/vat/DefaultVatDisplay';
import { VatSetting } from '../../types/vat.types';

export default function VatPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingVatSetting, setEditingVatSetting] = useState<VatSetting | undefined>();

  const handleCreateNew = () => {
    setEditingVatSetting(undefined);
    setShowForm(true);
  };

  const handleEdit = (vatSetting: VatSetting) => {
    setEditingVatSetting(vatSetting);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingVatSetting(undefined);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">VAT Management</h1>
          <DefaultVatDisplay />
        </div>

        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900">VAT Settings</h2>
              <button
                onClick={handleCreateNew}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium"
              >
                Create VAT Setting
              </button>
            </div>
          </div>
          
          <div className="p-6">
            <VatList onEdit={handleEdit} />
          </div>
        </div>
      </div>

      {showForm && (
        <VatForm
          vatSetting={editingVatSetting}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
}