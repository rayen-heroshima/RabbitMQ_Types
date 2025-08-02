const amqp = require('amqplib');
async function receiveEmail() {
    try {
        const connection = await amqp.connect('amqp://localhost');
        const channel = await connection.createChannel();
        await channel.assertQueue('non_user_email_Queue', { durable: true });

        channel.consume('non_user_email_Queue', (msg) => {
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


