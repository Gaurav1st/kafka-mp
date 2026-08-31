# Kafka Rider Updates (Practice Prototype)

A simple Apache Kafka practice project in Node.js to understand message streaming, consumer groups, and partition routing.

---

## 🐳 Step 0: Start Kafka using Docker

Choose **either** Option A (KRaft mode) **or** Option B (with Zookeeper):

### Option A: Kafka with KRaft (Modern - No Zookeeper needed)

```bash
docker run -d --name kafka-broker -p 9092:9092 \
  -e KAFKA_NODE_ID=1 \
  -e KAFKA_PROCESS_ROLES=broker,controller \
  -e KAFKA_LISTENERS=PLAINTEXT://0.0.0.0:9092,CONTROLLER://0.0.0.0:9093 \
  -e KAFKA_ADVERTISED_LISTENERS=PLAINTEXT://localhost:9092 \
  -e KAFKA_CONTROLLER_LISTENER_NAMES=CONTROLLER \
  -e KAFKA_CONTROLLER_QUORUM_VOTERS=1@localhost:9093 \
  -e KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR=1 \
  apache/kafka:latest

```

---

### Option B: Kafka with Zookeeper (Classic setup)

**1. Create a network:**

```bash
docker network create kafka-net

```

**2. Start Zookeeper:**

```bash
docker run -d --name zookeeper --network kafka-net -p 2181:2181 \
  -e ZOOKEEPER_CLIENT_PORT=2181 \
  confluentinc/cp-zookeeper:latest

```

**3. Start Kafka:**

```bash
docker run -d --name kafka-broker --network kafka-net -p 9092:9092 \
  -e KAFKA_ZOOKEEPER_CONNECT=zookeeper:2181 \
  -e KAFKA_ADVERTISED_LISTENERS=PLAINTEXT://localhost:9092 \
  -e KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR=1 \
  confluentinc/cp-kafka:latest

```

---

## 🚀 How to Run the App

### 1. Install Dependencies

```bash
npm install kafkajs

```

### 2. Create Topic (2 Partitions)

```bash
node admin.js

```

### 3. Start Consumer (Terminal 1)

```bash
node consumer.js group-1

```

### 4. Start Producer & Send Messages (Terminal 2)

```bash
node producer.js

```

**Input format in prompt:**

```text
> gaurav north
> rahul south

```

* `north` $\rightarrow$ Routes to **Partition 0**
* `south` $\rightarrow$ Routes to **Partition 1**

---

## 🛑 Stop & Cleanup Docker

**For KRaft:**

```bash
docker stop kafka-broker && docker rm kafka-broker

```

**For Zookeeper setup:**

```bash
docker stop kafka-broker zookeeper && docker rm kafka-broker zookeeper && docker network rm kafka-net

```