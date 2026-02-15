import type { CodegenConfig } from '@graphql-codegen/cli'
 
const config: CodegenConfig = {
  schema: 'https://cg.optimizely.com/content/v2?auth=5yqTqf0yPQTBov4GrbIKHqzV4IbUiIGqQOKbtNAEEgqZtzJq',
  overwrite: true,
  documents: ['src/**/*.ts'],
  ignoreNoDocuments: true,
    generates: {
        "../Models/Graph.cs": {
            plugins: ["c-sharp-operations"],
            config: {
                documentMode: "documentNode",
                typesafeOperation: true,
                namespaceName: 'Foundation.Features.Graph.Models',
                memberNameConvention: "pascalCase"
            },
        },
    }
}
 
export default config