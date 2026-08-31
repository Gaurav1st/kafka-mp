import { Kafka } from "kafkajs";

 const kafka = new Kafka({
  clientId: "Kafka-App",
  brokers: ["10.118.243.231:9092"],
});

export default kafka;