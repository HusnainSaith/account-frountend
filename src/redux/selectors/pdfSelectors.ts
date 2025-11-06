import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../store';

const selectPdfState = (state: RootState) => state.pdf;

export const selectIsGenerating = createSelector(
  [selectPdfState],
  (pdf) => pdf.isGenerating
);

export const selectPdfError = createSelector(
  [selectPdfState],
  (pdf) => pdf.error
);

export const selectLastGeneratedUrl = createSelector(
  [selectPdfState],
  (pdf) => pdf.lastGeneratedUrl
);