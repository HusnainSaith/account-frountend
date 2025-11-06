'use client';

import { useState, useRef } from 'react';
import { useUploadLogoMutation, useGetCurrentCompanyQuery } from '../../redux/api/companyApi';

export default function LogoUpload() {
  const { data: company } = useGetCurrentCompanyQuery();
  const [uploadLogo, { isLoading }] = useUploadLogoMutation();
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = async () => {
    const file = fileInputRef.current?.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('logo', file);

    try {
      await uploadLogo(formData);
      alert('Logo uploaded successfully');
      setPreview(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      console.error('Error uploading logo:', error);
    }
  };

  const handleRemovePreview = () => {
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold mb-6">Company Logo</h2>
      
      <div className="space-y-4">
        {/* Current Logo */}
        {company?.logoUrl && !preview && (
          <div>
            <label className="block text-sm font-medium mb-2">Current Logo</label>
            <div className="border rounded-lg p-4 bg-gray-50">
              <img
                src={company.logoUrl}
                alt="Company Logo"
                className="max-h-32 max-w-full object-contain"
              />
            </div>
          </div>
        )}

        {/* Preview */}
        {preview && (
          <div>
            <label className="block text-sm font-medium mb-2">Preview</label>
            <div className="border rounded-lg p-4 bg-gray-50 relative">
              <img
                src={preview}
                alt="Logo Preview"
                className="max-h-32 max-w-full object-contain"
              />
              <button
                onClick={handleRemovePreview}
                className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {/* File Input */}
        <div>
          <label className="block text-sm font-medium mb-2">
            {company?.logoUrl ? 'Upload New Logo' : 'Upload Logo'}
          </label>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="w-full border rounded px-3 py-2"
          />
          <p className="text-xs text-gray-500 mt-1">
            Supported formats: JPG, PNG, GIF. Max size: 5MB
          </p>
        </div>

        {/* Upload Button */}
        {preview && (
          <div className="flex justify-end">
            <button
              onClick={handleUpload}
              disabled={isLoading}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded font-medium disabled:opacity-50"
            >
              {isLoading ? 'Uploading...' : 'Upload Logo'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}