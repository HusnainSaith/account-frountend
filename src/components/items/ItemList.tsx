'use client';

import { useState } from 'react';
import { useGetItemsQuery, useDeleteItemMutation } from '../../redux/api/itemApi';
import { Item, ItemType } from '../../types/item.types';

interface ItemListProps {
  onEdit: (item: Item) => void;
}

export default function ItemList({ onEdit }: ItemListProps) {
  const { data: items, isLoading } = useGetItemsQuery();
  const [deleteItem] = useDeleteItemMutation();
  const [typeFilter, setTypeFilter] = useState<ItemType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const handleDelete = async (id: string) => {
    if (confirm('Deactivate this item?')) {
      await deleteItem(id);
    }
  };

  const categories = [...new Set(items?.map(item => item.category).filter(Boolean))] || [];

  const filteredItems = items?.filter(item => {
    const typeMatch = typeFilter === 'all' || item.itemType === typeFilter;
    const statusMatch = statusFilter === 'all' || 
      (statusFilter === 'active' && item.isActive) ||
      (statusFilter === 'inactive' && !item.isActive);
    const categoryMatch = categoryFilter === 'all' || item.category === categoryFilter;
    return typeMatch && statusMatch && categoryMatch;
  }) || [];

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex space-x-4">
        <select 
          value={typeFilter} 
          onChange={(e) => setTypeFilter(e.target.value as ItemType | 'all')}
          className="border rounded px-3 py-2"
        >
          <option value="all">All Types</option>
          <option value={ItemType.PRODUCT}>Product</option>
          <option value={ItemType.SERVICE}>Service</option>
        </select>
        
        <select 
          value={statusFilter} 
          onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'inactive')}
          className="border rounded px-3 py-2"
        >
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

        <select 
          value={categoryFilter} 
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="border rounded px-3 py-2"
        >
          <option value="all">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Item</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tax</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredItems.map((item) => (
              <tr key={item.id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{item.nameEn}</div>
                    {item.nameAr && (
                      <div className="text-sm text-gray-500" dir="rtl">{item.nameAr}</div>
                    )}
                    {item.sku && (
                      <div className="text-xs text-gray-400">SKU: {item.sku}</div>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    item.itemType === ItemType.PRODUCT 
                      ? 'bg-blue-100 text-blue-800' 
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {item.itemType}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {item.category || 'N/A'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <div>${item.unitPrice.toFixed(2)}</div>
                  {item.costPrice && (
                    <div className="text-xs text-gray-500">Cost: ${item.costPrice.toFixed(2)}</div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {item.itemType === ItemType.PRODUCT ? (
                    <span className={`${
                      item.currentStock !== undefined && item.currentStock < 10 
                        ? 'text-red-600 font-medium' 
                        : ''
                    }`}>
                      {item.currentStock ?? 'N/A'}
                    </span>
                  ) : (
                    'N/A'
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {item.isTaxable ? (
                    <span className="text-green-600">
                      {item.taxRate}%
                    </span>
                  ) : (
                    <span className="text-gray-400">No Tax</span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    item.isActive 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {item.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => onEdit(item)}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(item.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      Deactivate
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No items found matching the selected filters.
        </div>
      )}
    </div>
  );
}