import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../store';
import { CustomerType } from '../../types/customer.types';

const selectCustomerState = (state: RootState) => state.customer;

export const selectCurrentCustomer = createSelector(
  [selectCustomerState],
  (customer) => customer.currentCustomer
);

export const selectCustomerLoading = createSelector(
  [selectCustomerState],
  (customer) => customer.loading
);

export const selectCustomerError = createSelector(
  [selectCustomerState],
  (customer) => customer.error
);

export const selectActiveCustomers = createSelector(
  [selectCustomerState],
  (customer) => customer.customers.filter(c => c.isActive)
);

export const selectCustomersByType = createSelector(
  [selectCustomerState, (state: RootState, type: CustomerType) => type],
  (customer, type) => customer.customers.filter(c => c.customerType === type)
);

export const selectBusinessCustomers = createSelector(
  [selectCustomerState],
  (customer) => customer.customers.filter(c => c.customerType === CustomerType.BUSINESS)
);

export const selectIndividualCustomers = createSelector(
  [selectCustomerState],
  (customer) => customer.customers.filter(c => c.customerType === CustomerType.INDIVIDUAL)
);

export const selectCustomersWithTrn = createSelector(
  [selectCustomerState],
  (customer) => customer.customers.filter(c => c.taxRegistrationNumber)
);