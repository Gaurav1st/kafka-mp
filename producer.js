import kafka from './client.js'
import readline from 'readline'

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function init() {
  const producer = kafka.producer();

  console.log("Connecting Producer");
  await producer.connect();
  console.log("Producer Connected Successfully");

  rl.setPrompt("> ");
  rl.prompt();

  rl.on("line", async function (line) {
    const [riderName, location] = line.split(" ");

    // 1. Check: Agar pura input na mile to crash na ho
    if (!riderName || !location) return rl.prompt();

    await producer.send({
      topic: "zwigatto-rider-updates",
      messages: [
        {
          partition: location.toLowerCase() === "north" ? 0 : 1,
          key: "location-update",
          value: JSON.stringify({ name: riderName, location }),
        },
      ],
    });

    // 2. Next input ke liye prompt wapas dikhana
    rl.prompt();
  }).on("close", async () => {
    await producer.disconnect();
  });
}

init();