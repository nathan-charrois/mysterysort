import { createTheme, type MantineColorsTuple } from '@mantine/core'

const mystery: MantineColorsTuple = [
  '#f5f1ec',
  '#e9ded4',
  '#d7c4b4',
  '#bda18b',
  '#97765f',
  '#765741',
  '#604632',
  '#4d3727',
  '#3a291d',
  '#241811',
]

const exact: MantineColorsTuple = [
  '#eaf8ef',
  '#d3f0dc',
  '#a9dfb9',
  '#7ccd94',
  '#57bd76',
  '#3fad61',
  '#2f9e44',
  '#27843a',
  '#226932',
  '#1b5429',
]

const close: MantineColorsTuple = [
  '#fff8e6',
  '#fff0c2',
  '#ffe08a',
  '#ffcf50',
  '#ffc32a',
  '#f7b500',
  '#f08c00',
  '#c87300',
  '#9f5b00',
  '#794500',
]

const far: MantineColorsTuple = [
  '#f8f9fa',
  '#f1f3f5',
  '#e9ecef',
  '#dee2e6',
  '#ced4da',
  '#adb5bd',
  '#868e96',
  '#5c646b',
  '#3d444a',
  '#212529',
]

export const theme = createTheme({
  fontFamily: '"Google Sans Flex", system-ui, sans-serif',
  headings: {
    fontFamily: '"Google Sans Flex", system-ui, sans-serif',
    fontWeight: '650',
  },
  primaryColor: 'mystery',
  defaultRadius: 'sm',
  colors: {
    mystery,
    exact,
    close,
    far,
  },
  other: {
    appBackground: '#f7f1eb',
    surface: '#fffdf9',
    border: '#ded7cf',
    text: '#202124',
  },
})
