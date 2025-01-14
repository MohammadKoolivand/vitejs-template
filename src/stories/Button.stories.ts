import { Button } from '@/ui-kit'
import type { Meta, StoryObj } from '@storybook/react'
import { fn } from '@storybook/test'
import iconContained from '../assets/icons/add-contained.svg'
import iconOutlined from '../assets/icons/add-outlined.svg'
import '@/index.css'
import React from 'react'

const meta = {
  title: 'Example/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    // backgroundColor: { control: 'color' },
  },
  args: { onClick: fn() },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Contained: Story = {
  args: {
    text: 'Button',
    variant: 'contained',
    className: '',
  },
}

export const Outlined: Story = {
  args: {
    text: 'Button',
    variant: 'outlined',
  },
}

export const Text: Story = {
  args: {
    text: 'Button',
    variant: 'text',
  },
}
export const ContainedSuccess: Story = {
  args: {
    text: 'Button',
    variant: 'contained',
    className: '',
    color: 'success',
  },
}

export const OutlinedSuccess: Story = {
  args: {
    text: 'Button',
    variant: 'outlined',
    color: 'success',
  },
}

export const TextSuccess: Story = {
  args: {
    text: 'Button',
    variant: 'text',
    color: 'success',
  },
}
export const ContainedWarning: Story = {
  args: {
    text: 'Button',
    variant: 'contained',
    className: '',
    color: 'warning',
  },
}

export const OutlinedWarning: Story = {
  args: {
    text: 'Button',
    variant: 'outlined',
    color: 'warning',
  },
}

export const TextWarning: Story = {
  args: {
    text: 'Button',
    variant: 'text',
    color: 'warning',
  },
}
export const ContainedError: Story = {
  args: {
    text: 'Button',
    variant: 'contained',
    className: '',
    color: 'error',
  },
}

export const OutlinedError: Story = {
  args: {
    text: 'Button',
    variant: 'outlined',
    color: 'error',
  },
}

export const TextError: Story = {
  args: {
    text: 'Button',
    variant: 'text',
    color: 'error',
  },
}
export const ContainedInfo: Story = {
  args: {
    text: 'Button',
    variant: 'contained',
    className: '',
    color: 'info',
  },
}

export const OutlinedInfo: Story = {
  args: {
    text: 'Button',
    variant: 'outlined',
    color: 'info',
  },
}

export const TextInfo: Story = {
  args: {
    text: 'Button',
    variant: 'text',
    color: 'info',
  },
}

export const ContainedDisable: Story = {
  args: {
    text: 'Disable Button',
    variant: 'contained',
    disabled: true,
  },
}

export const OutlinedDisable: Story = {
  args: {
    text: 'Disable Button',
    variant: 'outlined',
    disabled: true,
  },
}

export const TextDisable: Story = {
  args: {
    text: 'Disable Button',
    variant: 'text',
    disabled: true,
  },
}

export const WithIconContained: Story = {
  args: {
    text: 'Button',
    icon: React.createElement('img', { width: '24px', height: '24px', src: iconContained }),
    variant: 'contained',
  },
}
export const WithIconOutlined: Story = {
  args: {
    text: 'Button',
    icon: React.createElement('img', { width: '24px', height: '24px', src: iconOutlined }),
    variant: 'outlined',
  },
}
export const WithIconText: Story = {
  args: {
    text: 'Button',
    icon: React.createElement('img', { width: '24px', height: '24px', src: iconOutlined }),
    variant: 'text',
  },
}
export const IconButtonContained: Story = {
  args: {
    icon: React.createElement('img', { width: '24px', height: '24px', src: iconContained }),
    variant: 'contained',
  },
}
export const IconButtonOutlined: Story = {
  args: {
    icon: React.createElement('img', { width: '24px', height: '24px', src: iconOutlined }),
    variant: 'outlined',
  },
}
export const IconButtonText: Story = {
  args: {
    icon: React.createElement('img', { width: '24px', height: '24px', src: iconOutlined }),
    variant: 'text',
  },
}
