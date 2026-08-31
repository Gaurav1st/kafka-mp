import  Kafka  from "./client.js";

async function init() {
  const admin = Kafka.admin();
  console.log("Admin connecting...");
await admin.connect();
  console.log("Adming Connection Success...");

  console.log("Creating Topic [zwigatto-rider-updates]");
 await admin.createTopics({
  topics: [{
    topic: 'zwigatto-rider-updates',
    numPartitions: 2, 
  }],
  waitForLeaders: true,
});
  console.log("Topic Created Success [zwigatto-rider-updates]");

  console.log("Disconnecting Admin..");
  await admin.disconnect();
}

init();