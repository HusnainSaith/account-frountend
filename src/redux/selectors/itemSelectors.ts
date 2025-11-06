import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../store';
import { ItemType } from '../../types/item.types';

const selectItemState = (state: RootState) => state.item;

export const selectCurrentItem = createSelector(
  [selectItemState],
  (item) => item.currentItem
);

export const selectItemLoading = createSelector(
  [selectItemState],
  (item) => item.loading
);

export const selectItemError = createSelector(
  [selectItemState],
  (item) => item.error
);

export const selectCategories = createSelector(
  [selectItemState],
  (item) => item.categories
);

export const selectActiveItems = createSelector(
  [selectItemState],
  (item) => item.items.filter(i => i.isActive)
);

export const selectItemsByType = createSelector(
  [selectItemState, (state: RootState, type: ItemType) => type],
  (item, type) => item.items.filter(i => i.itemType === type)
);

export const selectProductItems = createSelector(
  [selectItemState],
  (item) => item.items.filter(i => i.itemType === ItemType.PRODUCT)
);

export const selectServiceItems = createSelector(
  [selectItemState],
  (item) => item.items.filter(i => i.itemType === ItemType.SERVICE)
);

export const selectTaxableItems = createSelector(
  [selectItemState],
  (item) => item.items.filter(i => i.isTaxable)
);

export const selectLowStockItems = createSelector(
  [selectItemState],
  (item) => item.items.filter(i => 
    i.itemType === ItemType.PRODUCT && 
    i.currentStock !== undefined && 
    i.currentStock < 10
  )
);