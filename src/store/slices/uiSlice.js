import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    isLoading: true,
    progress: 0,
    isMobileNavOpen: false,
    selectedStackIngredient: 0,
    menuBookPage: 0,
    isMenuBookOpen: false,
    activeSection: 'hero'
  },
  reducers: {
    setLoadingProgress: (state, action) => {
      state.progress = action.payload;
      if (action.payload >= 100) {
        state.isLoading = false;
      }
    },
    finishLoading: (state) => {
      state.progress = 100;
      state.isLoading = false;
    },
    toggleMobileNav: (state) => {
      state.isMobileNavOpen = !state.isMobileNavOpen;
    },
    setMobileNavOpen: (state, action) => {
      state.isMobileNavOpen = action.payload;
    },
    setSelectedStackIngredient: (state, action) => {
      state.selectedStackIngredient = action.payload;
    },
    setMenuBookPage: (state, action) => {
      state.menuBookPage = action.payload;
    },
    toggleMenuBook: (state) => {
      state.isMenuBookOpen = !state.isMenuBookOpen;
    },
    setMenuBookOpen: (state, action) => {
      state.isMenuBookOpen = action.payload;
    },
    setActiveSection: (state, action) => {
      state.activeSection = action.payload;
    }
  }
});

export const {
  setLoadingProgress,
  finishLoading,
  toggleMobileNav,
  setMobileNavOpen,
  setSelectedStackIngredient,
  setMenuBookPage,
  toggleMenuBook,
  setMenuBookOpen,
  setActiveSection
} = uiSlice.actions;

export default uiSlice.reducer;
