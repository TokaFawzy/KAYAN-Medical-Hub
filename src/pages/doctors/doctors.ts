
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface Doctor {
  name: string;
  specialty: string;
  category: string;
  branches: string[];
  note?: string;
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
      name: 'د. حسام',
      specialty: 'علاج طبيعي للكشوفات فقط',
      category: 'examinations',
      branches: [],
      note: 'للكشوفات فقط ولا يقدم جلسات'
    },
    {
      name: 'د. عمرو عزام',
      specialty: 'مخ وأعصاب وعمود فقري',
      category: 'examinations',
      branches: []
    },
    {
      name: 'د. محمد صدقة',
      specialty: 'استشاري عظام',
      category: 'examinations',
      branches: []
    },
    {
      name: 'د. آية',
      specialty: 'أخصائي جلسات',
      category: 'sessions',
      branches: ['كفر الزيات', 'المهندسين']
    },
    {
      name: 'د. أسماء',
      specialty: 'أخصائي جلسات',
      category: 'sessions',
      branches: ['طنطا']
    },
    {
      name: 'د. كريم',
      specialty: 'أخصائي جلسات',
      category: 'sessions',
      branches: ['طنطا', 'كفر الزيات']
    },
    {
      name: 'د. وديع',
      specialty: 'أخصائي جلسات',
      category: 'sessions',
      branches: ['كفر الزيات', 'المهندسين']
    },
    {
      name: 'د. دنيا',
      specialty: 'التغذية العلاجية',
      category: 'nutrition',
      branches: []
    },
    {
      name: 'د. سهيلة',
      specialty: 'التغذية العلاجية',
      category: 'nutrition',
      branches: []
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
        ...doctor.branches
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
