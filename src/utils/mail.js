import Mailgen from "mailgen";
import nodemailer from "nodemailer";

const sendEmail = async (options) => {
    const mailGenerator = new Mailgen({
        theme: "default",
        product: {
            name: "Task Manager",
            link:"https://taskmanagerlink.com",
        }
    })

    const emailTextual = mailGenerator.generatePlaintext(options.mailgenContent)
    const emailHTML = mailGenerator.generate(options.mailgenContent)

    const transporter = nodemailer.createTransport({
        host: process.env.MAILTRAP_SMTP_HOST,
        port: process.env.MAILTRAP_SMTP_PORT,
        auth: {
            user: process.env.MAILTRAP_SMTP_USER,
            pass:process.env.MAILTRAP_SMTP_PASS
        }
    })

    const mail = {
        from: "mail.taskmanager@example.com",
        to: options.email,
        subject: options.subject,
        text: emailTextual,
        html: emailHTML,
    }

    try {
        await transporter.sendMail(mail)
    } catch (error) {
        console.error("Email service failed silently. Make sure you have provided your MAILTRAP credentials in the .env file")
        console.error("Error:" ,error)
    }
}

const emailVerificationMailgenContent = (username, verificationUrl) => {
  return {
    body: {
      name: username,
      intro: "Welcome to our App! we are excited to have you here",
      action: {
        instructions:
          "To verify your email please click on the following button",
        button: {
          color: "#ec03fc",
          text: "Verify your email",
          link: verificationUrl,
        },
      },
      outro: "Need help or have questions? just reply to this email",
    },
  };
};

const forgotPassowrdMailgenContent = (username, passwordResetUrl) => {
  return {
    body: {
      name: username,
      intro: "We got a request to reset the password of your account",
      action: {
        instructions: "To reset password click on the button below",
        button: {
          color: "#094274",
          text: "Reset Passowrd",
          link: passwordResetUrl,
        },
      },
      outro: "Need help or have questions? just reply to this email",
    },
  };
};

export {
    emailVerificationMailgenContent , forgotPassowrdMailgenContent,sendEmail
}