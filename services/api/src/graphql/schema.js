export const typeDefs = `#graphql
  type Query {
    health: String
  }

  type Mutation {
    ingestEvent(
      source: String!
      type: String!
      payload: String!
    ): Boolean
  }
`;
