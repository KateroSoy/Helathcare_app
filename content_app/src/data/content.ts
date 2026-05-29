import { EducationModule, Question, EvaluationQuestion } from '../types';

export const EDUCATION_MODULES: EducationModule[] = [
  {
    id: '1',
    slug: 'menstruasi-normal',
    title: 'Menstruasi Normal',
    summary: 'Pahami siklus, durasi, dan volume darah yang wajar pada tubuh Anda.',
    iconName: 'Calendar',
    sections: [
      {
        title: 'Apa itu Menstruasi Normal?',
        content: 'Menstruasi adalah luruhnya lapisan dinding rahim (endometrium) yang keluar berupa darah melalui vagina. Kondisi normal bervariasi bagi setiap individu.',
      },
      {
        title: 'Siklus Menstruasi',
        content: 'Siklus normal berkisar antara 21–35 hari, dihitung dari hari pertama haid hingga hari pertama haid berikutnya.',
        highlight: 'Rata-rata siklus adalah 28 hari.',
      },
      {
        title: 'Durasi & Volume',
        content: 'Durasi normal haid adalah 3–7 hari. Volume darah yang keluar sekitar 30–80 ml (mengganti pembalut 3–5 kali sehari).',
      }
    ],
    keyTakeaways: [
      'Siklus 21-35 hari',
      'Durasi 3-7 hari',
      'Gejala PMS ringan adalah normal'
    ]
  },
  {
    id: '2',
    slug: 'red-flag-menstruasi',
    title: 'Red Flag Menstruasi',
    summary: 'Kenali tanda-tanda yang memerlukan perhatian medis segera.',
    iconName: 'AlertTriangle',
    sections: [
      {
        title: 'Nyeri Berlebih (Dismenore)',
        content: 'Nyeri yang sangat hebat hingga tidak bisa beraktivitas, tetap sakit setelah minum obat nyeri, atau disertai pingsan.',
      },
      {
        title: 'Perdarahan Sangat Banyak',
        content: 'Harus mengganti pembalut setiap 1-2 jam, keluar gumpalan darah berukuran besar (>2.5cm), atau berlangsung lebih dari 10 hari.',
      },
      {
        title: 'Siklus Tidak Teratur',
        content: 'Siklus kurang dari 21 hari atau lebih dari 35 hari, atau sering terlambat haid lebih dari 3 bulan (amenorea).',
      }
    ],
    keyTakeaways: [
      'Nyeri yang mengganggu aktivitas total',
      'Ganti pembalut tiap 1 jam',
      'Pendarahan di luar siklus haid'
    ]
  },
  {
    id: '3',
    slug: 'myth-vs-fact',
    title: 'Mitos vs Fakta',
    summary: 'Meluruskan kesalahpahaman umum seputar menstruasi.',
    iconName: 'Info',
    sections: [
      {
        title: 'Mitos: Dilarang keramas saat haid',
        content: 'Fakta: Keramas saat haid sangat diperbolehkan untuk menjaga kebersihan diri dan tidak ada hubungannya dengan kelancaran darah haid.',
      },
      {
        title: 'Mitos: Minum air es bikin darah beku',
        content: 'Fakta: Minuman dingin tidak mempengaruhi siklus haid karena sistem pencernaan dan sistem reproduksi berada di jalur yang berbeda.',
      }
    ],
    keyTakeaways: [
      'Kebersihan tetap utama saat haid',
      'Pola makan tidak langsung membekukan darah'
    ]
  },
  {
    id: '4',
    slug: 'konsultasi',
    title: 'Kapan Harus Konsultasi?',
    summary: 'Rencana tindakan dan dokumentasi gejala sebelum ke dokter.',
    iconName: 'UserCheck',
    sections: [
      {
        title: 'Cari Bantuan Jika...',
        content: 'Nyeri sangat hebat, perdarahan berlebih, haid tidak teratur secara drastis, atau ada benjolan di area sekitar organ intim.',
      },
      {
        title: 'Persiapan Konsultasi',
        content: 'Catat tanggal mulai/selesai haid, hitung jumlah pembalut yang digunakan, dan deskripsikan rasa nyeri secara detail.',
      }
    ],
    keyTakeaways: [
      'Gunakan aplikasi tracker haid',
      'Jangan tunda jika ada gejala Red Flag',
      'Siapkan riwayat haid 3 bulan terakhir'
    ]
  }
];

export const PRETEST_QUESTIONS: Question[] = [
  {
    id: 'q1',
    question: 'Berapa rentang siklus menstruasi yang dianggap normal?',
    options: ['10-15 hari', '15-20 hari', '21-35 hari', 'Lebih dari 40 hari'],
    correctAnswer: '21-35 hari'
  },
  {
    id: 'q2',
    question: 'Kapan nyeri haid dianggap sebagai tanda bahaya (Red Flag)?',
    options: [
      'Nyeri ringan di awal haid',
      'Nyeri yang hilang setelah istirahat',
      'Nyeri hebat hingga pingsan atau tidak bisa sekolah/bekerja',
      'Pegal di area pinggang'
    ],
    correctAnswer: 'Nyeri hebat hingga pingsan atau tidak bisa sekolah/bekerja'
  },
  {
    id: 'q3',
    question: 'Berapa durasi menstruasi yang normal?',
    options: ['1 hari', '3-7 hari', '14-21 hari', 'Tidak menentu setiap bulan'],
    correctAnswer: '3-7 hari'
  }
];

export const POSTTEST_QUESTIONS: Question[] = [...PRETEST_QUESTIONS]; // Often same for research

export const EVALUATION_QUESTIONS: EvaluationQuestion[] = [
  {
    id: 'ev1',
    type: 'likert',
    question: 'Seberapa mudah website ini digunakan?',
    options: ['Sangat Sulit', 'Sulit', 'Biasa Saja', 'Mudah', 'Sangat Mudah']
  },
  {
    id: 'ev2',
    type: 'likert',
    question: 'Seberapa jelas materi yang disampaikan?',
    options: ['Sangat Tidak Jelas', 'Tidak Jelas', 'Cukup Jelas', 'Jelas', 'Sangat Jelas']
  },
  {
    id: 'ev3',
    type: 'short_text',
    question: 'Apa saran Anda untuk perbaikan website edukasi ini?'
  }
];
