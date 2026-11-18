import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  branches = ['طنطا', 'كفر الزيات','المهندسين','كوم حمادة','الزقازيق'];

  services = [
    'علاج طبيعى وتأهيل',
    'المخ والاعصاب والعمودالفقرى',
    'العظام',
    'التغذية',
    'أخرى'
  ];

  form = {
    fullName: '',
    phone: '',
    branch: '',
    service: '',
    message: ''
  };

  submitInquiry(): void {
    const text = [
      'استفسار جديد من موقع KAYAN\n',
      `الاسم: ${this.form.fullName}`,
      `رقم الهاتف: ${this.form.phone}`,
      `الفرع: ${this.form.branch}`,
      `نوع الخدمة: ${this.form.service}\n`,
      `الرسالة: ${this.form.message}`
    ].join('\n');

    const whatsappUrl = `https://wa.me/201222258010?text=${encodeURIComponent(text)}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  }
}
