'use client';

import { useState } from 'react';
import { useGetTemplatesQuery, useSetDefaultTemplateMutation, useInitializeSystemTemplatesMutation } from '../../redux/api/templateApi';
import { InvoiceTemplate, TemplateType, Language, Country } from '../../types/template.types';

interface TemplateListProps {
  onEdit?: (template: InvoiceTemplate) => void;
}

export default function TemplateList({ onEdit }: TemplateListProps) {
  const { data: templates, isLoading } = useGetTemplatesQuery();
  const [setDefaultTemplate] = useSetDefaultTemplateMutation();
  const [initializeSystemTemplates] = useInitializeSystemTemplatesMutation();
  const [typeFilter, setTypeFilter] = useState<TemplateType | 'all'>('all');
  const [languageFilter, setLanguageFilter] = useState<Language | 'all'>('all');

  const handleSetDefault = async (id: string) => {
    if (confirm('Set this as the default template?')) {
      await setDefaultTemplate(id);
    }
  };

  const handleInitializeSystem = async () => {
    if (confirm('Initialize system templates? This will create default templates.')) {
      await initializeSystemTemplates();
    }
  };

  const filteredTemplates = templates?.filter(template => {
    const typeMatch = typeFilter === 'all' || template.type === typeFilter;
    const languageMatch = languageFilter === 'all' || template.language === languageFilter;
    return typeMatch && languageMatch;
  }) || [];

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="space-y-4">
      {/* Filters and Actions */}
      <div className="flex justify-between items-center">
        <div className="flex space-x-4">
          <select 
            value={typeFilter} 
            onChange={(e) => setTypeFilter(e.target.value as TemplateType | 'all')}
            className="border rounded px-3 py-2"
          >
            <option value="all">All Types</option>
            <option value={TemplateType.STANDARD}>Standard</option>
            <option value={TemplateType.MINIMAL}>Minimal</option>
            <option value={TemplateType.DETAILED}>Detailed</option>
            <option value={TemplateType.CUSTOM}>Custom</option>
          </select>
          
          <select 
            value={languageFilter} 
            onChange={(e) => setLanguageFilter(e.target.value as Language | 'all')}
            className="border rounded px-3 py-2"
          >
            <option value="all">All Languages</option>
            <option value={Language.EN}>English</option>
            <option value={Language.AR}>Arabic</option>
          </select>
        </div>

        <button
          onClick={handleInitializeSystem}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded text-sm"
        >
          Initialize System Templates
        </button>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <div key={template.id} className="bg-white rounded-lg shadow border overflow-hidden">
            <div className="p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-medium text-gray-900">{template.name}</h3>
                  {template.nameAr && (
                    <p className="text-sm text-gray-500" dir="rtl">{template.nameAr}</p>
                  )}
                </div>
                {template.isDefault && (
                  <span className="px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                    Default
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-2 mb-3">
                <span className={`px-2 py-1 text-xs rounded-full ${
                  template.type === TemplateType.CUSTOM 
                    ? 'bg-purple-100 text-purple-800'
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {template.type}
                </span>
                <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-800">
                  {template.language.toUpperCase()}
                </span>
                {template.country && (
                  <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">
                    {template.country}
                  </span>
                )}
              </div>

              {(template.description || template.descriptionAr) && (
                <div className="mb-3">
                  {template.description && (
                    <p className="text-sm text-gray-600">{template.description}</p>
                  )}
                  {template.descriptionAr && (
                    <p className="text-sm text-gray-600" dir="rtl">{template.descriptionAr}</p>
                  )}
                </div>
              )}

              <div className="flex justify-between items-center pt-3 border-t">
                <div className="flex space-x-2">
                  {onEdit && (
                    <button 
                      onClick={() => onEdit(template)}
                      className="text-blue-600 hover:text-blue-900 text-sm"
                    >
                      Edit
                    </button>
                  )}
                  <button className="text-green-600 hover:text-green-900 text-sm">
                    Preview
                  </button>
                </div>
                {!template.isDefault && (
                  <button 
                    onClick={() => handleSetDefault(template.id)}
                    className="text-orange-600 hover:text-orange-900 text-sm"
                  >
                    Set Default
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No templates found matching the selected filters.
        </div>
      )}
    </div>
  );
}