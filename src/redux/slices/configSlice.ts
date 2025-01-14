import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '../store'

interface ConfigState {
  themeMode: 'light' | 'dark'
}

const initialState: ConfigState = {
  themeMode: 'dark',
}

const configSlice = createSlice({
  name: 'config',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      if (state.themeMode === 'light') {
        document.documentElement.classList.add('dark')
        state.themeMode = 'dark'
      } else {
        document.documentElement.classList.remove('dark')
        state.themeMode = 'light'
      }
      localStorage.setItem('themeMode', state.themeMode)
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.themeMode = action.payload
      localStorage.setItem('themeMode', action.payload)
    },
  },
})

export const { toggleTheme, setTheme } = configSlice.actions
export const ConfigInfo = (state: RootState) => state.appConfigs

export default configSlice.reducer
