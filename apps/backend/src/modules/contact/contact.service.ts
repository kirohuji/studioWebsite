import { Injectable } from '@nestjs/common';

@Injectable()
export class ContactService {
  // For now, just log the message. In production, send an email or store in DB.
  async submit(body: { name: string; email: string; message: string }) {
    console.log('📬 Contact submission:', body);
    return { success: true, message: '感谢您的留言，我们会尽快回复！' };
  }
}
