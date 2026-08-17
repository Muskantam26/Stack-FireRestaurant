import { createSlice } from '@reduxjs/toolkit';

const reservationSlice = createSlice({
  name: 'reservation',
  initialState: {
    formData: {
      name: '',
      phone: '',
      email: '',
      location: 'Mumbai — Bandra West',
      date: new Date().toISOString().split('T')[0],
      time: '19:30',
      guests: '2 Guests',
      specialRequests: ''
    },
    isSubmitting: false,
    isConfirmedModalOpen: false,
    confirmedDetails: null
  },
  reducers: {
    updateFormField: (state, action) => {
      const { field, value } = action.payload;
      state.formData[field] = value;
    },
    setReservationLocation: (state, action) => {
      state.formData.location = action.payload;
    },
    submitReservationStart: (state) => {
      state.isSubmitting = true;
    },
    submitReservationSuccess: (state, action) => {
      state.isSubmitting = false;
      state.confirmedDetails = { ...state.formData, confirmationId: 'SF-' + Math.floor(100000 + Math.random() * 900000) };
      state.isConfirmedModalOpen = true;
    },
    closeConfirmedModal: (state) => {
      state.isConfirmedModalOpen = false;
      state.formData = {
        name: '',
        phone: '',
        email: '',
        location: 'Mumbai — Bandra West',
        date: new Date().toISOString().split('T')[0],
        time: '19:30',
        guests: '2 Guests',
        specialRequests: ''
      };
    }
  }
});

export const {
  updateFormField,
  setReservationLocation,
  submitReservationStart,
  submitReservationSuccess,
  closeConfirmedModal
} = reservationSlice.actions;

export default reservationSlice.reducer;
