const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

exports.sendOrderConfirmation = async (user, order) => {
  try {
    const mailOptions = {
      from: `"Hotel Food Ordering" <${process.env.EMAIL_USER}>`,
      to: user.email,
      subject: 'Order Confirmation',
      html: `
        <h2>Order Confirmed!</h2>
        <p>Hello ${user.name},</p>
        <p>Your order #${order._id} has been confirmed.</p>
        <p><strong>Total Amount:</strong> $${order.totalAmount}</p>
        <p><strong>Estimated Delivery:</strong> ${order.estimatedDeliveryTime.toLocaleString()}</p>
        <p>Thank you for ordering with us!</p>
      `,
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Error sending email:', error);
  }
};

exports.sendOrderStatusUpdate = async (user, order, newStatus) => {
  try {
    const statusMessages = {
      preparing: 'is being prepared',
      ready: 'is ready for pickup/delivery',
      'out_for_delivery': 'is out for delivery',
      delivered: 'has been delivered',
    };

    const message = statusMessages[newStatus] || `status has been updated to ${newStatus}`;

    const mailOptions = {
      from: `"Hotel Food Ordering" <${process.env.EMAIL_USER}>`,
      to: user.email,
      subject: `Order Status Update - ${newStatus}`,
      html: `
        <h2>Order Status Updated</h2>
        <p>Hello ${user.name},</p>
        <p>Your order #${order._id} ${message}.</p>
        <p><strong>Current Status:</strong> ${newStatus}</p>
        <p>Thank you for ordering with us!</p>
      `,
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Error sending email:', error);
  }
};