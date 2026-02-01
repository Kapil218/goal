import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "event-api",
  brokers: [process.env.KAFKA_BROKER || "localhost:9092"]
});

export const producer = kafka.producer();
