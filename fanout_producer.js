const amqp = require('amqplib');

async function publish() {
  const connection = await amqp.connect('amqp://localhost');
  const channel = await connection.createChannel();

  const exchangeName = 'logs';
  const msg = 'Hello from producer to fanout exchange!';

  await channel.assertExchange(exchangeName, 'fanout', { durable: false });

  channel.publish(exchangeName, '', Buffer.from(msg));
  console.log(`[x] Sent: ${msg}`);

  setTimeout(() => {
    connection.close();
    process.exit(0);
  }, 500);
}

publish().catch(console.error);
