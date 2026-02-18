import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class MailService {
    private transporter=nodemailer.createTransport({
        host:'smtp.gmail.com',
        port:587,
        secure:false,
        auth:{
            user:'saurabhmaiti4281@gmail.com',
            pass:'bbii oymz znkh yeda'
        }
    })

    async sendOtp(to:string,otp:string){
        await this.transporter.sendMail({
            from:`Ecommerce App <saurabhmaiti4281@gmail.com>`,
            to,
            subject:'Your OTP',
            text:`Your OTP is ${otp}`
        })
    }
}
