
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
    private readonly transporter: nodemailer.Transporter;

    constructor(private readonly config: ConfigService) {
        const port = Number(this.config.get<string>('SMTP_PORT') ?? 587);

        this.transporter = nodemailer.createTransport({
            host: this.config.getOrThrow<string>('SMTP_HOST'),
            port,
            secure: port === 465,
            auth: {
                user: this.config.getOrThrow<string>('SMTP_USER'),
                pass: this.config.getOrThrow<string>('SMTP_PASS'),
            },
        });
    }

    async sendWelcomeEmail(to: string, name: string): Promise<void> {
        await this.transporter.sendMail({
            from: this.config.getOrThrow<string>('MAIL_FROM'),
            to,
            subject: 'Welcome to Campus Fair!',
            text: `Hello ${name}, welcome to Campus Fair! We are excited to have you with us.`,
            html: `
                <h2>Welcome to Campus Fair, ${name}!</h2>
                <p>We are excited to have you with us.</p>
                <p>Thank you for joining Campus Fair.</p>
            `,
        });
    }
}
