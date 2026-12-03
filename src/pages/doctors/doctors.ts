
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface Doctor {
  name: string;
  specialty: string;
  category: string;
  img:string;
}

@Component({
  selector: 'app-doctors',
  imports: [RouterLink, FormsModule],
  templateUrl: './doctors.html',
  styleUrl: './doctors.css',
})
export class Doctors {
  searchText = '';
  selectedCategory = 'all';

  categories = [
    { id: 'all', name: 'جميع الأطباء' },
    { id: 'examinations', name: 'أطباء الكشوفات' },
    { id: 'sessions', name: 'أطباء الجلسات' },
    { id: 'nutrition', name: 'أطباء التغذية' }
  ];

  doctors: Doctor[] = [
    {
      name: 'د. حسام حسن ابو عيطة',
      specialty:'أخصائى أمراض العمود الفقرى وخشونة الركبة وأمراض الكتف',
      category: 'examinations',
      img:'Hosam.jpg'
    },
    {
      name: 'د. عمرو عزام',
      specialty: ' أستشارى المخ والأعصاب والعمود فقري',
      category: 'examinations',
      img:'Amr.jpeg'
    },
    {
      name: 'د. محمد عبدالفتاح صدقة',
      specialty: 'استشاري عظام ومناظير الركبة والكتف والحوض',
      category: 'examinations',
      img:'Mohammed.jpeg'

    },
    {
      name: 'د. آية طه',
      specialty: 'أخصائي جلسات',
      category: 'sessions',
      img:'Aya.jpg',
    },
    {
      name: 'د. أسماء فؤاد ابو الوفا',
      specialty: 'أخصائي جلسات',
      category: 'sessions',
      img:'Asmaa.jpg'
    },
    {
      name: 'د. كريم الدقرانى',
      specialty: 'أخصائي جلسات',
      category: 'sessions',
      img:'Karim.jpeg'
    },
    {
      name: 'د. أحمد ذكى',
      specialty: 'أخصائي جلسات',
      category: 'sessions',
      img:'Ahmed.jpeg'

    },
    {
      name: 'د. إسراء ماضى',
      specialty: 'أخصائي جلسات',
      category: 'sessions',
      img:'Esraa.jpeg'

    },
    {
      name: ' د. دنياأبو السعود',
      specialty: 'التغذية العلاجية',
      category: 'nutrition',
      img:'Donia.jpeg'

    },
    {
      name: 'د. سهيلة عبدالعزيز',
      specialty: 'التغذية العلاجية',
      category: 'nutrition',
      img:'Sohila.jpeg'

    },
    {
      name: 'د. حبيبة محمد سمير',
      specialty: 'التغذية العلاجية',
      category: 'nutrition',
      img:'Habiba.jpeg'

    },
    {
      name: 'د. رنا الشوره',
      specialty: 'التغذية العلاجية',
      category: 'nutrition',
      img:'Rana.PNG'
    }
  ];

  get filteredDoctors(): Doctor[] {
    const search = this.searchText.trim().toLowerCase();

    return this.doctors.filter(doctor => {
      const matchesCategory =
        this.selectedCategory === 'all' ||
        doctor.category === this.selectedCategory;

      const searchableText = [
        doctor.name,
        doctor.specialty,
      ].join(' ').toLowerCase();

      return matchesCategory && searchableText.includes(search);
    });
  }

  get visibleGroups() {
    const groups = [
      { id: 'examinations', title: 'أطباء الكشوفات', description: 'الأطباء المختصون بالكشف والتقييم الطبي.' },
      { id: 'sessions', title: 'أطباء الجلسات', description: 'فريق الجلسات والتأهيل حسب الفروع المتاحة.' },
      { id: 'nutrition', title: 'أطباء التغذية', description: 'متخصصو التغذية العلاجية.' }
    ];

    return groups
      .filter(group => this.selectedCategory === 'all' || this.selectedCategory === group.id)
      .map(group => ({
        ...group,
        doctors: this.filteredDoctors.filter(doctor => doctor.category === group.id)
      }))
      .filter(group => group.doctors.length > 0);
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
  }
}
