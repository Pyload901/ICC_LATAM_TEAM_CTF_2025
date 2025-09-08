const nodemailer = require('nodemailer');


async function createTestEtherealAccount() {
    let testAccount = await nodemailer.createTestAccount();

    return nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        auth: {
            user: testAccount.user,
            pass: testAccount.pass,
        },
    });
    }

async function sendEmail(emailAddress, token) {
    return new Promise(async (resolve) => {
        try {
            let message = {
                to: emailAddress,
                subject: 'Password Reset Token',
                html: `
                    <p><b>Hello</b> <i>${emailAddress}</i></p>
                    <p>Here is your password reset token: ${token}</p>
                    <p>Please use this token to proceed with your password reset process.</p>
                    <img width="540" height="304" src="//media1.tenor.com/m/1cbzhT0TKTMAAAAd/cat-asleep.gif"/></p>
                `,
            };

            const transporter = await createTestEtherealAccount();

            let info = await transporter.sendMail(message);
            transporter.close();

            resolve({
                success: true,
                response: `<iframe 
                    style='height:calc(100vh - 4px); width:100%; box-sizing: border-box;' scrolling='no' frameborder=0 
                    src='${nodemailer.getTestMessageUrl(info)}'
                >`
            });
        } catch (e) {
            resolve({
                success: false,
                message: 'Something went wrong: ' + e.message
            });
        }
    });
}

module.exports = { sendEmail };