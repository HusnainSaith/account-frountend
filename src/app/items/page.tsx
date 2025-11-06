'use client';

import { useState } from 'react';
import ItemList from '../../components/items/ItemList';
import ItemForm from '../../components/items/ItemForm';
import { Item } from '../../types/item.types';

export default function ItemsPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<Item | undefined>();

  const handleCreateNew = () => {
    setEditingItem(undefined);
    setShowForm(true);
  };

  const handleEdit = (item: Item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingItem(undefined);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6">
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold text-gray-900">Items</h1>
              <button
                onClick={handleCreateNew}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium"
              >
                Create Item
              </button>
            </div>
          </div>
          
          <div className="p-6">
            <ItemList onEdit={handleEdit} />
          </div>
        </div>
      </div>

      {showForm && (
        <ItemForm
          item={editingItem}
          onClose={handleCloseForm}
        />
      )}
    </div>
  );
}