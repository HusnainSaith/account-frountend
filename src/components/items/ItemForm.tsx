'use client';

import { useState } from 'react';
import { useCreateItemMutation, useUpdateItemMutation, useGetCategoriesQuery, useAiSuggestMutation } from '../../redux/api/itemApi';
import { CreateItemRequest, UpdateItemRequest, Item, ItemType } from '../../types/item.types';

interface ItemFormProps {
  item?: Item;
  onClose: () => void;
}

export default function ItemForm({ item, onClose }: ItemFormProps) {
  const [createItem] = useCreateItemMutation();
  const [updateItem] = useUpdateItemMutation();
  const { data: categories } = useGetCategoriesQuery();
  const [aiSuggest] = useAiSuggestMutation();
  
  const [formData, setFormData] = useState({
    nameEn: item?.nameEn || '',
    nameAr: item?.nameAr || '',
    descriptionEn: item?.descriptionEn || '',
    descriptionAr: item?.descriptionAr || '',
    itemType: item?.itemType || ItemType.PRODUCT,
    unitPrice: item?.unitPrice || 0,
    costPrice: item?.costPrice || 0,
    taxRate: item?.taxRate || 5,
    isTaxable: item?.isTaxable ?? true,
    category: item?.category || '',
    sku: item?.sku || '',
    currentStock: item?.currentStock || 0,
    isActive: item?.isActive ?? true,
  });

  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (item) {
        await updateItem({ id: item.id, data: formData as UpdateItemRequest });
      } else {
        await createItem(formData as CreateItemRequest);
      }
      onClose();
    } catch (error) {
      console.error('Error saving item:', error);
    }
  };

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAiSuggest = async () => {
    if (!formData.nameEn) return;
    try {
      const result = await aiSuggest(formData.nameEn);
      setSuggestions(result.data?.suggestions || []);
      setShowSuggestions(true);
    } catch (error) {
      console.error('Error getting AI suggestions:', error);
    }
  };

  const applySuggestion = (suggestion: string) => {
    handleChange('nameEn', suggestion);
    setShowSuggestions(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">
              {item ? 'Edit Item' : 'Create Item'}
            </h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name (English) *</label>
                <div className="flex">
                  <input
                    type="text"
                    value={formData.nameEn}
                    onChange={(e) => handleChange('nameEn', e.target.value)}
                    className="flex-1 border rounded-l px-3 py-2"
                    required
                  />
                  <button
                    type="button"
                    onClick={handleAiSuggest}
                    className="bg-purple-500 text-white px-3 py-2 rounded-r hover:bg-purple-600"
                    title="AI Suggestions"
                  >
                    AI
                  </button>
                </div>
                {showSuggestions && suggestions.length > 0 && (
                  <div className="mt-2 border rounded bg-white shadow-lg max-h-32 overflow-y-auto">
                    {suggestions.map((suggestion, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => applySuggestion(suggestion)}
                        className="w-full text-left px-3 py-2 hover:bg-gray-100 text-sm"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Name (Arabic)</label>
                <input
                  type="text"
                  value={formData.nameAr}
                  onChange={(e) => handleChange('nameAr', e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  dir="rtl"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Description (English)</label>
                <textarea
                  value={formData.descriptionEn}
                  onChange={(e) => handleChange('descriptionEn', e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description (Arabic)</label>
                <textarea
                  value={formData.descriptionAr}
                  onChange={(e) => handleChange('descriptionAr', e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  rows={3}
                  dir="rtl"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Item Type *</label>
                <select
                  value={formData.itemType}
                  onChange={(e) => handleChange('itemType', e.target.value as ItemType)}
                  className="w-full border rounded px-3 py-2"
                  required
                >
                  <option value={ItemType.PRODUCT}>Product</option>
                  <option value={ItemType.SERVICE}>Service</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Category</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => handleChange('category', e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  list="categories"
                />
                <datalist id="categories">
                  {categories?.map((cat) => (
                    <option key={cat} value={cat} />
                  ))}
                </datalist>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">SKU</label>
                <input
                  type="text"
                  value={formData.sku}
                  onChange={(e) => handleChange('sku', e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  placeholder="LAP001"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Unit Price *</label>
                <input
                  type="number"
                  value={formData.unitPrice}
                  onChange={(e) => handleChange('unitPrice', parseFloat(e.target.value) || 0)}
                  className="w-full border rounded px-3 py-2"
                  min="0"
                  step="0.01"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Cost Price</label>
                <input
                  type="number"
                  value={formData.costPrice}
                  onChange={(e) => handleChange('costPrice', parseFloat(e.target.value) || 0)}
                  className="w-full border rounded px-3 py-2"
                  min="0"
                  step="0.01"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tax Rate (%)</label>
                <input
                  type="number"
                  value={formData.taxRate}
                  onChange={(e) => handleChange('taxRate', parseFloat(e.target.value) || 0)}
                  className="w-full border rounded px-3 py-2"
                  min="0"
                  step="0.01"
                />
              </div>
            </div>

            {formData.itemType === ItemType.PRODUCT && (
              <div>
                <label className="block text-sm font-medium mb-1">Current Stock</label>
                <input
                  type="number"
                  value={formData.currentStock}
                  onChange={(e) => handleChange('currentStock', parseInt(e.target.value) || 0)}
                  className="w-full border rounded px-3 py-2 max-w-xs"
                  min="0"
                />
              </div>
            )}

            <div className="flex items-center space-x-6">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isTaxable"
                  checked={formData.isTaxable}
                  onChange={(e) => handleChange('isTaxable', e.target.checked)}
                  className="mr-2"
                />
                <label htmlFor="isTaxable" className="text-sm font-medium">
                  Taxable Item
                </label>
              </div>
              
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={formData.isActive}
                  onChange={(e) => handleChange('isActive', e.target.checked)}
                  className="mr-2"
                />
                <label htmlFor="isActive" className="text-sm font-medium">
                  Active
                </label>
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-6 border-t">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border rounded text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                {item ? 'Update' : 'Create'} Item
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}