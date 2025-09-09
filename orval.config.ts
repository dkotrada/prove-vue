export default {
  api: {
    input: 'http://localhost:8080/v3/api-docs', // SpringDoc OpenAPI spec
    output: {
      target: './src/api',
      client: 'fetch',         // Native fetch client
      mock: false,
      validate: false,         
      mode: 'tags-split',      // Optional: split endpoints by tags
      override: {
        mutator: {
          path: './src/api/fetcher.ts', // Optional: custom fetch wrapper
          name: 'customFetcher',
        },
      },
    },
  },
};
