'use client';

import { useGetDefaultVatRateQuery, useGetVatSettingsQuery } from '../../redux/api/vatApi';

export default function DefaultVatDisplay() {
  const { data: defaultRate } = useGetDefaultVatRateQuery();
  const { data: vatSettings } = useGetVatSettingsQuery();

  const defaultSetting = vatSettings?.find(setting => setting.isDefault);

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
      <h3 className="text-lg font-medium text-blue-900 mb-2">Default VAT Setting</h3>
      {defaultSetting ? (
        <div className="space-y-2">
          <div className="flex items-center space-x-4">
            <span className="text-2xl font-bold text-blue-900">
              {defaultSetting.vatRate}%
            </span>
            <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">
              {defaultSetting.country}
            </span>
          </div>
          {defaultSetting.description && (
            <div className="text-sm text-blue-800">{defaultSetting.description}</div>
          )}
          {defaultSetting.descriptionAr && (
            <div className="text-sm text-blue-700" dir="rtl">{defaultSetting.descriptionAr}</div>
          )}
        </div>
      ) : (
        <div className="text-blue-800">
          No default VAT rate configured. Please set a default rate.
        </div>
      )}
    </div>
  );
}