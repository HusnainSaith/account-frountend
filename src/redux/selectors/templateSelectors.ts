import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../store';
import { TemplateType, Language, Country } from '../../types/template.types';

const selectTemplateState = (state: RootState) => state.template;

export const selectCurrentTemplate = createSelector(
  [selectTemplateState],
  (template) => template.currentTemplate
);

export const selectDefaultTemplate = createSelector(
  [selectTemplateState],
  (template) => template.defaultTemplate
);

export const selectTemplateLoading = createSelector(
  [selectTemplateState],
  (template) => template.loading
);

export const selectTemplateError = createSelector(
  [selectTemplateState],
  (template) => template.error
);

export const selectTemplatesByType = createSelector(
  [selectTemplateState, (state: RootState, type: TemplateType) => type],
  (template, type) => template.templates.filter(t => t.type === type)
);

export const selectTemplatesByLanguage = createSelector(
  [selectTemplateState, (state: RootState, language: Language) => language],
  (template, language) => template.templates.filter(t => t.language === language)
);

export const selectTemplatesByCountry = createSelector(
  [selectTemplateState, (state: RootState, country: Country) => country],
  (template, country) => template.templates.filter(t => t.country === country)
);

export const selectDefaultTemplates = createSelector(
  [selectTemplateState],
  (template) => template.templates.filter(t => t.isDefault)
);

export const selectCustomTemplates = createSelector(
  [selectTemplateState],
  (template) => template.templates.filter(t => t.type === TemplateType.CUSTOM)
);

export const selectSystemTemplates = createSelector(
  [selectTemplateState],
  (template) => template.templates.filter(t => t.type !== TemplateType.CUSTOM)
);