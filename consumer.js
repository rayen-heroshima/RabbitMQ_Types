const amqp = require('amqplib');
async function receiveEmail() {
    try {
        const connection = await amqp.connect('amqp://localhost');
        const channel = await connection.createChannel();
        await channel.assertQueue('email_Queue', { durable: true });

        channel.consume('email_Queue', (msg) => {
            if (msg !== null) {
                const email = JSON.parse(msg.content.toString());
                console.log('Received email:', email);
                channel.ack(msg); // Acknowledge the message
            }
        });
    } catch (error) {
        console.error('Error receiving email:', error);
    }
}

receiveEmail();


