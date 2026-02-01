import { producer } from "../config/kafka.js";

export const publishEvent = async (event) => {
  await producer.send({
    topic: "events.raw",
    messages: [
      {
        value: JSON.stringify(event)
      }
    ]
  });
};
