import redis from "../config/redis.js";
import { publishEvent } from "../producers/eventProducer.js";

export const ingestEvent = async ({ source, type, payload }) => {
  // Increment operational counter
  await redis.incr(`event:type:${type}`);

  const event = {
    source,
    type,
    payload,
    timestamp: Date.now()
  };

  // Publish to Kafka
  await publishEvent(event);

  return true;
};
