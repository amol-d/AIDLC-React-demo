import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { defaultLanguage, type SupportedLanguage } from '@aidlc/shared';

interface SettingsState {
  language: SupportedLanguage;
}

const initialState: SettingsState = { language: defaultLanguage };

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<SupportedLanguage>) => {
      state.language = action.payload;
    },
  },
});

export const { setLanguage } = settingsSlice.actions;
export default settingsSlice.reducer;
