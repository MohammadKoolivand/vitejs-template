import { Provider } from 'react-redux'
import { store } from '../src/redux/store'
import '../src/index.css'
import React from 'react'
import type { Preview } from '@storybook/react'
import '../src/index.css'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  globals: {
    theme: 'light',
  },
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Global theme for components',
      defaultValue: 'light',
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light Mode' },
          { value: 'dark', title: 'Dark Mode' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const { theme } = context.globals

      document.documentElement.classList.toggle('dark', theme === 'dark')

      return (
        <Provider store={store}>
          <div className={theme === 'dark' ? 'dark' : ''}>
            <Story />
          </div>
        </Provider>
      )
    },
  ],
}

export default preview
