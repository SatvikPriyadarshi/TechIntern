const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const port = 3000;

// Middleware to parse the request body
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

// Route to serve the HTML form
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Route to handle form submission
app.post('/send-email', (req, res) => {
    const { name, email, message } = req.body;

    // Create a Nodemailer transporter using SMTP transport
    let transporter = nodemailer.createTransport({
        service: 'gmail', // Replace with your email provider
        auth: {
            user: 'pratikkr14@gmail.com',
            pass: 'bdna fqpn ppzy zshx'
        }
    });

    // Set up email data
    let mailOptions = {
        from: email, // sender address
        to: 'pratikkr14@gmail.com', // receiver address
        subject: Contact Form Submission: ${subject}, // Subject line
        html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #ccc; padding: 20px; border-radius: 5px;">
                <h2 style="color: #4CAF50; text-align: center;">New Contact Form Submission</h2>
                <p style="font-size: 16px; line-height: 1.5;"><strong>Name:</strong> ${name}</p>
                <p style="font-size: 16px; line-height: 1.5;"><strong>Email:</strong> ${email}</p>
                <p style="font-size: 16px; line-height: 1.5;"><strong>Subject:</strong> ${subject}</p>
                <p style="font-size: 16px; line-height: 1.5;"><strong>Message:</strong> ${message}</p>
            </div>
        `
    };

    // Send email
    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.log(error);
            return res.status(500).send('There was an error sending the email.');
        }
        console.log('Email sent: ' + info.response);
        res.send('Email sent successfully!');
    });
});

// Start the server
app.listen(port, () => {
    console.log(Server running at http://localhost:${port});
});