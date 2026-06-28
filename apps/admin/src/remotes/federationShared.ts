export const federationShared = {
  react: {
    singleton: true,
    requiredVersion: '^19.2.7',
    eager: true,
  },
  'react-dom': {
    singleton: true,
    requiredVersion: '^19.2.7',
    eager: true,
  },
  'react-router-dom': {
    singleton: true,
    requiredVersion: '^7.18.0',
    eager: true,
  },
  '@apollo/client': {
    singleton: true,
    requiredVersion: '^4.2.3',
  },
} as const