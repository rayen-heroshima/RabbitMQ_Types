const amqp = require('amqplib');

async function consume() {
  const connection = await amqp.connect('amqp://localhost');
  const channel = await connection.createChannel();

  const exchangeName = 'logs';

  await channel.assertExchange(exchangeName, 'fanout', { durable: false });

  // Let RabbitMQ generate a unique, exclusive, auto-delete queue
  const q = await channel.assertQueue('', { exclusive: true });

  // Bind the queue to the fanout exchange
  await channel.bindQueue(q.queue, exchangeName, '');

  console.log(`[x] Waiting for messages in queue: ${q.queue}`);
  channel.consume(q.queue, msg => {
    if (msg.content) {
      console.log(`[x] Received: ${msg.content.toString()}`);
    }
  }, { noAck: true });
}

consume().catch(console.error);
