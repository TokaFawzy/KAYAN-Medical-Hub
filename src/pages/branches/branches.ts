
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-branches',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './branches.html',
  styleUrl: './branches.css',
})
export class Branches {
  branchGroups = [
    {
      title: 'العلاج الطبيعي والتغذية',
      branches: [
        {
          city: 'المهندسين',
          address: '33 شارع عبد المنعم رياض، متفرع من شارع البطل أحمد عبد العزيز، أعلى فول الدقي، الدور الأول.',
          tags: ['العلاج الطبيعي', 'التغذية'],
          location:"",
          hasContact: true
        },
        {
          city: 'طنطا',
          address: 'شارع النحاس قبل إشارة الفتح، أعلى البنك العربي، الدور الأول.',
          tags: ['العلاج الطبيعي', 'التغذية'],
          location:"",
          hasContact: true
        },
        {
          city: 'كفر الزيات',
          address: 'ميدان أوسكار، عمارة أوسكار، الدور الرابع.',
          tags: ['العلاج الطبيعي', 'التغذية'],
          location:"",
          hasContact: true
        },
        {
          city: 'كفر الزيات',
          address: 'شارع الجيش عند توكيل اورنج',
          tags: ['العلاج الطبيعي', 'التغذية'],
          location:"",
          hasContact: true
        },
        {
          city: 'بسيون',
          address: 'المحطة الرئيسية، خلف خط الإسكندرية، أمام أوكازيون، أعلى معمل المختبر، الدور الثاني.',
          tags: ['العلاج الطبيعي', 'التغذية'],
          hasContact: true
        }
      ]
    },
    {
      title: 'المخ والأعصاب والعمود الفقري',
      branches: [
        {
          city: 'المهندسين',
          address:  '33 شارع عبد المنعم رياض، متفرع من شارع البطل أحمد عبد العزيز، أعلى فول الدقي، الدور الأول.',
          tags: ['مخ وأعصاب', 'عمود فقري'],
          hasContact: true
        },
        {
          city: 'طنطا',
          address:  'شارع النحاس قبل إشارة الفتح، أعلى البنك العربي، الدور الأول.',
          tags: ['مخ وأعصاب', 'عمود فقري'],
          hasContact: true
        }
      ]
    },
    {
      title: 'العظام',
      branches: [
        {
          city: 'المهندسين',
          address:  '33 شارع عبد المنعم رياض، متفرع من شارع البطل أحمد عبد العزيز، أعلى فول الدقي، الدور الأول.',
          tags: ['العظام'],
          hasContact: true
        },
        {
          city: 'طنطا',
          address:  'شارع النحاس قبل إشارة الفتح، أعلى البنك العربي، الدور الأول.',
          tags: ['العظام'],
          hasContact: true
        },
        {
          city: 'كفر الزيات',
          address: 'ميدان أوسكار، عمارة أوسكار، الدور الرابع.',
          tags: ['العظام'],
          hasContact: true
        },
      ]
    }
  ];
}
