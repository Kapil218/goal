import { ingestEvent } from "../services/eventService.js";

export const resolvers = {
  Query: {
    health: () => "OK"
  },
  Mutation: {
    ingestEvent: async (_, args) => {
      return ingestEvent(args);
    }
  }
};
