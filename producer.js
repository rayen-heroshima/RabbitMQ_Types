const amqp = require('amqplib');

async function sendEmail(){
    try {
        const connection = await amqp.connect('amqp://localhost');
        const channel = await connection.createChannel();
        const exchange = 'email_Exchange';
        const routingKey = 'email_RoutingKey';
        const routingKeyForNonUser = 'email_RoutingKeyForNonUser';
        const message = {
            to : 'ray@example.comsss',
            subject: 'Test Email',
            body: 'This is a test email sent using RabbitMQ.'
        }

        await channel.assertExchange(exchange, 'direct', { durable: true });
        await channel.assertQueue('email_Queue', { durable: true });
        await channel.assertQueue('non_user_email_Queue', { durable: true });
        await channel.bindQueue('non_user_email_Queue', exchange, routingKeyForNonUser);
        await channel.bindQueue('email_Queue', exchange, routingKey);
        channel.publish(exchange, routingKeyForNonUser, Buffer.from(JSON.stringify(message)));
        console.log('Email message sent:', message);
        setTimeout(() => {
            connection.close();
        }, 500);

    } catch (error) {
        console.error('Error sending email:', error);
    }
}


sendEmail();