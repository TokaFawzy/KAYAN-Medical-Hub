
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Contact } from '../contact/contact';

@Component({
  selector: 'app-branches',
  standalone: true,
  imports: [CommonModule],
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
          location:"https://maps.app.goo.gl/e2zPLoSDYTpS53ft8",
          hasContact: true,
          Contact:'01222258010'
        },
        {
          city: 'طنطا',
          address: 'شارع النحاس قبل إشارة الفتح، أعلى البنك العربي، الدور الأول.',
          tags: ['العلاج الطبيعي', 'التغذية'],
          location:"https://maps.app.goo.gl/cBiWLt45hwDMvKkLA",
          hasContact: true,
          Contact:'01277746005'
        },
        {
          city: 'كفر الزيات',
          address: 'ميدان أوسكار، عمارة أوسكار، الدور الرابع.',
          tags: ['العلاج الطبيعي', 'التغذية'],
          location:"https://maps.app.goo.gl/PmGk4JJrEedLwqG38",
          hasContact: true,
          Contact:"01055046867"
        },
        {
          city: 'كفر الزيات',
          address: 'شارع الجيش عند توكيل اورنج',
          tags: ['العلاج الطبيعي', 'التغذية'],
          location:"https://maps.app.goo.gl/Bd1B7c5ug84C9wFM7",
          hasContact: true,
          Contact:"01055046867"
        },
        {
          city: 'بسيون',
          address: 'المحطة الرئيسية، خلف خط الإسكندرية، أمام أوكازيون، أعلى معمل المختبر، الدور الثاني.',
          tags: ['العلاج الطبيعي', 'التغذية'],
          location:"https://maps.app.goo.gl/CZ5gPVC3o4MEkGXbA",
          hasContact: true,
          Contact:'01016028172'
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
          location:"https://maps.app.goo.gl/e2zPLoSDYTpS53ft8",
          hasContact: true,
          Contact:'01222258010'

        },
        {
          city: 'طنطا',
          address:  'شارع النحاس قبل إشارة الفتح، أعلى البنك العربي، الدور الأول.',
          tags: ['مخ وأعصاب', 'عمود فقري'],
          location:"https://maps.app.goo.gl/Lshsm8TqgNHYuaN48",
          hasContact: true,
          Contact:'01277746005'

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
          location:"https://maps.app.goo.gl/e2zPLoSDYTpS53ft8",
          hasContact: true,
          Contact:'01222258010'
        },
        {
          city: 'طنطا',
          address:  'شارع النحاس قبل إشارة الفتح، أعلى البنك العربي، الدور الأول.',
          tags: ['العظام'],
          location:"https://maps.app.goo.gl/Lshsm8TqgNHYuaN48",
          hasContact: true,
          Contact:'01277746005'
        },
        {
          city: 'كفر الزيات',
          address: 'ميدان أوسكار، عمارة أوسكار، الدور الرابع.',
          tags: ['العظام'],
          location:"https://maps.app.goo.gl/PmGk4JJrEedLwqG38",
          hasContact: true,
          Contact:"01055046867"
        },
      ]
    }
  ];
}
