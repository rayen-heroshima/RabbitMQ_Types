const amqp = require('amqplib');

async function consume() {
  const connection = await amqp.connect('amqp://localhost');
  const channel = await connection.createChannel();
  const exchangeName = 'topic_logs';

  await channel.assertExchange(exchangeName, 'topic', { durable: false });
  const q = await channel.assertQueue('', { exclusive: true });

  const bindingKeys = ['system.*']; // can be *.error, app.#, etc.

  for (const key of bindingKeys) {
    channel.bindQueue(q.queue, exchangeName, key);
  }

  console.log(`Waiting for messages with pattern(s): ${bindingKeys}`);
  channel.consume(q.queue, msg => {
    console.log(`Received [${msg.fields.routingKey}]:`, msg.content.toString());
  }, { noAck: true });
}

consume().catch(console.error);
