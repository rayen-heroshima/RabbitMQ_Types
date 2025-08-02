const amqp = require('amqplib');

async function publish() {
  const connection = await amqp.connect('amqp://localhost');
  const channel = await connection.createChannel();
  const exchangeName = 'topic_logs';
  const msg = 'This is a warning log';
  const routingKey = 'system.warning';

  await channel.assertExchange(exchangeName, 'topic', { durable: false });
  channel.publish(exchangeName, routingKey, Buffer.from(msg));

  console.log(`Sent [${routingKey}]:`, msg);
  setTimeout(() => {
    connection.close();
    process.exit(0);
  }, 500);
}

publish().catch(console.error);
