---
name: "content-graph"
description: "Use when the user asks to convert the code from Episerver search and navigation to Content Graph. This includes converting search providers, indexers, and related configuration to use Content Graph instead of Episerver's built-in search and navigation features."
---

# Content Graph Skill

Convert Episerver search and navigation code to use Content Graph. This includes changing the search provider, indexer configuration, and any related code to leverage Content Graph's capabilities instead of Episerver's built-in search and navigation features.

## When to use
- When a user requests to convert a class from Episerver search and navigation to Content Graph, such as changing the search provider or indexer configuration.


## Workflow
1. Review the class or code snippet provided by the user.
2. Identify any references to Episerver search and navigation features.
3. Review and associated C# models used by Episerver search and navigation.
4. Map Episerver search and navigation concepts to their Content Graph equivalents.
5. `Features/Graph/Models/Graph.cs` contains the GraphQL models/types.`


## Approach
 - Use GraphQL.Client to interact with the Content Graph API.
 - when writing a graphql query, the filters, sort ordering should be passed in as variables.
 - All generated code should be placed in the `Features/Graph` folder.
 
## Examples
```


```

## GraphQL Reference map
- **`https://docs.developers.optimizely.com/platform-optimizely/docs/understanding-graphql-basics`**: 
- **`https://docs.developers.optimizely.com/platform-optimizely/docs/search-content-with-graphql`**: 
- **`https://docs.developers.optimizely.com/platform-optimizely/docs/sort-content-with-graphql`**: 
- **`https://docs.developers.optimizely.com/platform-optimizely/docs/filter-content-with-optimizely-graph`**: 
- **`https://docs.developers.optimizely.com/platform-optimizely/docs/graphql-best-practices`**: 
- **`https://docs.developers.optimizely.com/platform-optimizely/docs/crafting-queries-filters-and-relationships`**: 
- **`https://docs.developers.optimizely.com/platform-optimizely/docs/recent-articles-by-tag`**: 
- **`https://docs.developers.optimizely.com/platform-optimizely/docs/product-search-with-inventory`**: 
- **`https://docs.developers.optimizely.com/platform-optimizely/docs/block-with-image-and-metadata`**: 
- **`https://docs.developers.optimizely.com/platform-optimizely/docs/query`**: 
- **`https://docs.developers.optimizely.com/platform-optimizely/docs/arguments`**: 
- **`https://docs.developers.optimizely.com/platform-optimizely/docs/filter`**: 
- **`https://docs.developers.optimizely.com/platform-optimizely/docs/logical-connectors`**: 
- **`https://docs.developers.optimizely.com/platform-optimizely/docs/operators`**: 
- **`https://docs.developers.optimizely.com/platform-optimizely/docs/inline-fragments-for-content-schema`**: 
- **`https://docs.developers.optimizely.com/platform-optimizely/docs/synonyms`**: 
- **`https://docs.developers.optimizely.com/platform-optimizely/docs/boosting`**: 
- **`https://docs.developers.optimizely.com/platform-optimizely/docs/hit-count`**: 
- **`https://docs.developers.optimizely.com/platform-optimizely/docs/autocomplete`**: 

## Episerver Find Reference map
https://docs.developers.optimizely.com/content-management-system/v1.1.0-search-and-navigation/docs/auto-boosting
https://docs.developers.optimizely.com/content-management-system/v1.1.0-search-and-navigation/docs/boosting-with-filters
https://docs.developers.optimizely.com/content-management-system/v1.1.0-search-and-navigation/docs/boosting-with-weights
https://docs.developers.optimizely.com/content-management-system/v1.1.0-search-and-navigation/docs/best-bets
https://docs.developers.optimizely.com/content-management-system/v1.1.0-search-and-navigation/docs/free-text-search
https://docs.developers.optimizely.com/content-management-system/v1.1.0-search-and-navigation/docs/pagination-skip-and-take
https://docs.developers.optimizely.com/content-management-system/v1.1.0-search-and-navigation/docs/projections
https://docs.developers.optimizely.com/content-management-system/v1.1.0-search-and-navigation/docs/language-specific-queries
https://docs.developers.optimizely.com/content-management-system/v1.1.0-search-and-navigation/docs/synonyms

https://docs.developers.optimizely.com/content-management-system/v1.1.0-search-and-navigation/docs/filter-facets
https://docs.developers.optimizely.com/content-management-system/v1.1.0-search-and-navigation/docs/histogram-facets
https://docs.developers.optimizely.com/content-management-system/v1.1.0-search-and-navigation/docs/range-facets
https://docs.developers.optimizely.com/content-management-system/v1.1.0-search-and-navigation/docs/terms-facets
https://docs.developers.optimizely.com/content-management-system/v1.1.0-search-and-navigation/docs/filtering
https://docs.developers.optimizely.com/content-management-system/v1.1.0-search-and-navigation/docs/boolean
https://docs.developers.optimizely.com/content-management-system/v1.1.0-search-and-navigation/docs/datetime
https://docs.developers.optimizely.com/content-management-system/v1.1.0-search-and-navigation/docs/filter-and-filterhits
https://docs.developers.optimizely.com/content-management-system/v1.1.0-search-and-navigation/docs/numerical
https://docs.developers.optimizely.com/content-management-system/v1.1.0-search-and-navigation/docs/strings