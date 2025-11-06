import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../store';
import { Country } from '../../types/vat.types';

const selectVatState = (state: RootState) => state.vat;

export const selectCurrentVatSetting = createSelector(
  [selectVatState],
  (vat) => vat.currentVatSetting
);

export const selectVatLoading = createSelector(
  [selectVatState],
  (vat) => vat.loading
);

export const selectVatError = createSelector(
  [selectVatState],
  (vat) => vat.error
);

export const selectDefaultVatRate = createSelector(
  [selectVatState],
  (vat) => vat.defaultVatRate
);

export const selectVatSettingsByCountry = createSelector(
  [selectVatState, (state: RootState, country: Country) => country],
  (vat, country) => vat.vatSettings.filter(setting => setting.country === country)
);

export const selectDefaultVatSetting = createSelector(
  [selectVatState],
  (vat) => vat.vatSettings.find(setting => setting.isDefault)
);

export const selectVatSettingsByRate = createSelector(
  [selectVatState],
  (vat) => vat.vatSettings.sort((a, b) => a.vatRate - b.vatRate)
);

export const selectCountriesWithVat = createSelector(
  [selectVatState],
  (vat) => [...new Set(vat.vatSettings.map(setting => setting.country))]
);