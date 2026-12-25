export interface DivisionMember {
  name: string;
  role?: string;
  photo: string;
}

export interface DivisionItem {
  id: string;
  code: string;
  name: string;
  summary: string;
  logo: string;
  focusAreas: string[];
  leaders: DivisionMember[];
  members: DivisionMember[];
}

export interface MissionItem {
  title: string;
  desc: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  category: string;
  divisionCode: string;
  schedulePlaceholder: string;
  summary: string;
  highlights: string[];
  image?: string;
  imagePlaceholderLabel: string;
  link?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  tag: string;
  image: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  detail: string;
  year: string;
}

export interface StatItem {
  label: string;
  value: string;
  note: string;
}

export const himatikaData = {
  organization: {
    shortName: 'HIMATIKA UTY',
    fullName: 'Himpunan Mahasiswa Informatika',
    university: 'Universitas Teknologi Yogyakarta',
    faculty: 'Fakultas Sains dan Teknologi — Prodi S1 Informatika',
    foundedDate: '18 Juni 2007',
    cabinetName: 'Kabinet Renaisance',
    cabinetPeriod: 'Kepengurusan 2025/2026',
    cabinetTagline: '[PLACEHOLDER: Tagline Resmi Kabinet Renaisance]',
    logoUrl: '/images/logo-himatika.png',
    logoPlaceholder: 'Logo Resmi HIMATIKA UTY',
  },

  hero: {
    renderMode: '3d' as '3d' | 'photo25d',
    giantWordmark: 'HIMATIKA',
    headline: 'Wadah Kolaborasi & Karya Mahasiswa Informatika UTY',
    subheadline:
      'HIMATIKA adalah rumah bagi inovasi, di mana kode bertemu kreativitas. Berdiri sejak 18 Juni 2007 di Universitas Teknologi Yogyakarta.',
    primaryCta: { label: 'Kenali HIMATIKA', href: '#tentang' },
    secondaryCta: { label: 'Lihat Program Kerja', href: '#proker' },
    buildingCutoutImage: '/images/uty-campus-cutout.png?v=2',
    buildingFallbackImage: '/images/uty-hero-hd.jpg',
    quickLinks: [
      { label: 'Profil & Sejarah', href: '#tentang', desc: 'Berdiri 18 Juni 2007' },
      { label: 'Struktur Divisi', href: '#divisi', desc: '6 Pilar Kepengurusan' },
      { label: 'Program Kerja', href: '#proker', desc: 'Event & Kegiatan Rutin' },
      { label: 'Galeri & Prestasi', href: '#galeri', desc: 'Dokumentasi Mahasiswa' },
    ],
  },

  about: {
    title: 'Rumah bagi Inovasi, di Mana Kode Bertemu Kreativitas',
    history:
      'Didirikan pada 18 Juni 2007 sebagai pilar kolaborasi mahasiswa Informatika Universitas Teknologi Yogyakarta, HIMATIKA UTY berdedikasi untuk mendorong batas kemungkinan melalui riset, pengembangan, dan semangat kebersamaan demi membangun masa depan digital yang inklusif.',
    vision:
      'Membangun Himpunan Mahasiswa Informatika yang menjadi wadah yang terbuka untuk pengembangan diri mahasiswa secara teknis dan profesional, serta siap menghadapi tantangan industri.',
    missions: [
      {
        title: 'Komunitas Inklusif',
        desc: 'Menjadi wadah komunitas yang inklusif dan terbuka untuk seluruh mahasiswa Informatika, dengan menyediakan platform kolaborasi dan pengembangan diri dalam berbagai peluang belajar dan berbagi pengalaman.',
      },
      {
        title: 'Program Inovatif',
        desc: 'Menyediakan program-program yang kompetitif dan inovatif untuk mendukung pengembangan potensi mahasiswa Informatika, baik secara individu maupun kelompok.',
      },
      {
        title: 'Keterlibatan Aktif',
        desc: 'Mendorong keterlibatan aktif mahasiswa dalam setiap kegiatan, program kerja, dan pengambilan keputusan organisasi, termasuk kesempatan menjadi volunteer dalam berbagai project.',
      },
    ] as MissionItem[],
    photos: {
      primary: '/images/himatika-activity.png',
      primaryCaption: 'Kebersamaan & kolaborasi pengurus HIMATIKA UTY',
      secondary: '/images/himatika-ristek.png',
      secondaryCaption: 'Divisi Riset & Teknologi (RISTEK) HIMATIKA UTY',
    },
    stats: [
      {
        label: 'Tahun Berdiri',
        value: '2007',
        note: '18 Juni 2007 di Kampus UTY',
      },
      {
        label: 'Pengurus Aktif',
        value: '35',
        note: 'Pengurus Kabinet Renaisance 2025/2026',
      },
      {
        label: 'Divisi Kerja',
        value: '6',
        note: 'BPH, PSDM, RISTEK, KOMINFO, HUMAS, BUMH',
      },
    ] as StatItem[],
  },

  leadership: {
    anchorTitle: 'Kabinet Renaisance',
    anchorSubtitle:
      'Sinergi 35 pengurus lintas enam divisi dalam mendorong pengembangan teknis, profesional, dan kebersamaan mahasiswa Informatika UTY.',
    chairperson: 'Andhika Prasetyo',
    viceChairperson: "Ahmad Rif'an Fairus",
  },

  divisions: [
    {
      id: 'bph',
      code: 'BPH',
      name: 'Badan Pengurus Harian',
      summary:
        'Inti koordinasi dan administrasi organisasi untuk memastikan seluruh program kerja berjalan lancar.',
      logo: '/LogoDivisi/bph.png',
      focusAreas: ['Koordinasi Organisasi', 'Administrasi & Arsip', 'Manajemen Keuangan'],
      leaders: [
        {
          name: 'Andhika Prasetyo',
          role: 'Ketua',
          photo: '/Divisi/BPH/Andhika Prasetyo ( Ketua ).JPG',
        },
        {
          name: "Ahmad Rif'an Fairus",
          role: 'Wakil Ketua',
          photo: "/Divisi/BPH/Ahmad Rif'an Fairus ( Wakil ).JPG",
        },
      ],
      members: [
        { name: 'Febriyanti Putri', photo: '/Divisi/BPH/Febriyanti Putri.JPG' },
        { name: 'Keisha Salsabila', photo: '/Divisi/BPH/Keisha Salsabila.JPG' },
        { name: 'Raditya Kama Cahyadewa', photo: '/Divisi/BPH/Raditya Kama Cahyadewa.JPG' },
        { name: 'Raja Fahd Saefudin', photo: '/Divisi/BPH/Raja Fahd Saefudin.JPG' },
      ],
    },
    {
      id: 'ristek',
      code: 'RISTEK',
      name: 'Riset dan Teknologi',
      summary:
        'Mempelajari dan mengembangkan teknologi terbaru serta melakukan riset inovatif di bidang informatika.',
      logo: '/LogoDivisi/logo_ristekrevisiniboss2xali.png',
      focusAreas: ['Pelatihan & Workshop IT', 'Riset Keilmuan', 'Pengembangan Teknologi'],
      leaders: [
        {
          name: 'Faiz Nurdiana',
          role: 'Ketua Divisi',
          photo: '/Divisi/RISTEK/Faiz Nurdiana ( Ketua ).JPG',
        },
        {
          name: 'Yohanes',
          role: 'Wakil Ketua Divisi',
          photo: '/Divisi/RISTEK/Yohanes ( Wakil ).JPG',
        },
      ],
      members: [{ name: 'Usamah As Salafi', photo: '/Divisi/RISTEK/Usamah As Salafi.JPG' }],
    },
    {
      id: 'kominfo',
      code: 'KOMINFO',
      name: 'Komunikasi dan Informasi',
      summary:
        'Mengelola arus informasi organisasi dan media sosial untuk membangun branding HIMATIKA.',
      logo: '/LogoDivisi/logo kominfo.png',
      focusAreas: ['Media Sosial & Website', 'Desain & Dokumentasi', 'Publikasi Informasi'],
      leaders: [
        {
          name: 'Nasywa Nurhaliza Prasetyo',
          role: 'Ketua Divisi',
          photo: '/Divisi/KOMINPO/Nasywa Nurhaliza Prasetyo ( Ketua ).JPG',
        },
        {
          name: 'Iqbal Maulana Aqsho',
          role: 'Wakil Ketua Divisi',
          photo: '/Divisi/KOMINPO/Iqbal Maulana Aqsho ( Wakil ).JPG',
        },
      ],
      members: [
        { name: 'Dery Wahyu Perdana', photo: '/Divisi/KOMINPO/Dery Wahyu Perdana.JPG' },
        { name: 'Fraderka Nur Choerun K', photo: '/Divisi/KOMINPO/Fraderka Nur Choerun K.JPG' },
        { name: 'Mochammad Adi Prawira', photo: '/Divisi/KOMINPO/Mochammad Adi Prawira.JPG' },
        { name: 'Muhammad Idris Anwar', photo: '/Divisi/KOMINPO/Muhammad Idris Anwar.JPG' },
        { name: 'Ong, Jevanio Atansya', photo: '/Divisi/KOMINPO/Ong, Jevanio Atansya.JPG' },
        { name: 'Ramadani Gymnastiar', photo: '/Divisi/KOMINPO/Ramadani Gymnastiar.JPG' },
      ],
    },
    {
      id: 'psdm',
      code: 'PSDM',
      name: 'Pengembangan Sumber Daya Mahasiswa',
      summary:
        'Fokus pada pengkaderan dan pengembangan kapasitas anggota melalui berbagai pelatihan.',
      logo: '/LogoDivisi/psdm2.png',
      focusAreas: ['Kaderisasi & Makrab', 'Upgrading Pengurus', 'Minat & Bakat'],
      leaders: [
        {
          name: 'I Komang Aditya',
          role: 'Ketua Divisi',
          photo: '/Divisi/PSDM/I Komang Aditya ( Ketua ).JPG',
        },
        {
          name: 'Intan Najwa Tefa',
          role: 'Wakil Ketua Divisi',
          photo: '/Divisi/PSDM/Intan Najwa Tefa ( Wakil ).JPG',
        },
      ],
      members: [
        { name: 'Asrory Febrianto', photo: '/Divisi/PSDM/Asrory Febrianto.JPG' },
        { name: 'Farokhi Akbar Assobakh', photo: '/Divisi/PSDM/Farokhi Akbar Assobakh.JPG' },
        {
          name: 'Mohamad Syafaatul Ikhwani',
          photo: '/Divisi/PSDM/Mohamad Syafaatul Ikhwani.JPG',
        },
        { name: 'Rahmat Arbai', photo: '/Divisi/PSDM/Rahmat Arbai.JPG' },
      ],
    },
    {
      id: 'humas',
      code: 'HUMAS',
      name: 'Hubungan Masyarakat',
      summary:
        'Membangun relasi eksternal dengan pihak universitas, organisasi lain, dan instansi luar.',
      logo: '/LogoDivisi/Logo Humas_-01.png',
      focusAreas: ['Relasi Eksternal & Studi Banding', 'Aspirasi Mahasiswa', 'Pengabdian Masyarakat'],
      leaders: [
        {
          name: 'Muhammad Najmi',
          role: 'Ketua Divisi',
          photo: '/Divisi/HUMASS/Muhammad Najmi ( Ketua ).JPG',
        },
        {
          name: 'Winda Seftiana Rizki',
          role: 'Wakil Ketua Divisi',
          photo: '/Divisi/HUMASS/Winda Seftiana Rizki ( Wakil ).JPG',
        },
      ],
      members: [
        { name: 'Albin Rhamdani Wibowo', photo: '/Divisi/HUMASS/Albin Rhamdani Wibowo.JPG' },
        { name: 'Kayla Difi Mevia Putri', photo: '/Divisi/HUMASS/Kayla Difi Mevia Putri.JPG' },
        { name: 'Ria Yunita', photo: '/Divisi/HUMASS/Ria Yunita.JPG' },
        { name: 'Yolisia Enjel', photo: '/Divisi/HUMASS/Yolisia Enjel.JPG' },
      ],
    },
    {
      id: 'bumh',
      code: 'BUMH',
      name: 'Badan Usaha Milik Himpunan',
      summary:
        'Mengelola sisi kewirausahaan dan dana usaha mandiri untuk mendukung finansial organisasi.',
      logo: '/LogoDivisi/logo BUMH.png',
      focusAreas: ['Himatika Merch & Atribut', 'Kewirausahaan Mandiri', 'Kemitraan Usaha'],
      leaders: [
        {
          name: 'Rafli Maulana',
          role: 'Ketua Divisi',
          photo: '/Divisi/BUMH/Rafli Maulana ( Ketua).JPG',
        },
        {
          name: 'Arel Reinkar Wijaya',
          role: 'Wakil Ketua Divisi',
          photo: '/Divisi/BUMH/Arel Reinkar Wijaya(Wakil).JPG',
        },
      ],
      members: [
        { name: 'Miftakhul Syauqi', photo: '/Divisi/BUMH/Miftakhul Syauqi.JPG' },
        { name: 'Nanda Agustin', photo: '/Divisi/BUMH/Nanda Agustin.JPG' },
        { name: 'Siti Muyassaroh', photo: '/Divisi/BUMH/Siti Muyassaroh.JPG' },
        { name: "Ya'izmi Dinihardi", photo: "/Divisi/BUMH/Ya'izmi Dinihardi.JPG" },
      ],
    },
  ] as DivisionItem[],

  programs: [
    {
      id: 'informatics-talk',
      title: 'Informatics Talk: Beyond AI',
      category: 'Seminar Teknologi',
      divisionCode: 'RISTEK',
      schedulePlaceholder: '18 Desember 2026 • 07.30 – 11.30 WIB • Ruang Sidang Lt. 3 Kampus 1 UTY',
      summary:
        'Seminar unggulan bertajuk "Beyond AI: Engineering The Future With Intelligent Agents" bersama Moch. Ari Nasihudin, S.Kom., M.Eng. (AI Specialist, Torcons AI) dan MS Hendriyawan A, S.T., M.Eng., Ph.D. (Wakil Rektor IV UTY).',
      highlights: [
        'HTM Mahasiswa UTY 15K • Umum 15K (Early Bird) / 20K',
        'Benefit: E-Certificate, Snack, Sticker & PPT Materi',
        'Narahubung: 0858-4234-7599 (Bonaventura Yuan Arya S)',
      ],
      image: '/images/event-informatics-talk.jpg',
      imagePlaceholderLabel: 'Poster Informatics Talk: Beyond AI',
    },
    {
      id: 'bancakan-2026',
      title: 'BANCAKAN 2026 — JogjaDevs × HIMATIKA UTY',
      category: 'Kolaborasi Komunitas',
      divisionCode: 'HUMAS',
      schedulePlaceholder: '19 Desember 2026 • Universitas Teknologi Yogyakarta • Gratis (Free)',
      summary:
        'Konferensi komunitas teknologi "Software is now everyone\'s business" yang diselenggarakan JogjaDevs berkolaborasi dengan HIMATIKA UTY dan Universitas Teknologi Yogyakarta.',
      highlights: [
        '20+ sesi paralel & 20+ komunitas teknologi Yogyakarta',
        'Topik AI Engineering, AI Business, QA, Cloud & Security',
        'Pendaftaran gratis melalui reg.jogjadevs.org',
      ],
      image: '/images/event-bancakan-2026.jpg',
      imagePlaceholderLabel: 'Poster BANCAKAN 2026',
      link: 'https://reg.jogjadevs.org',
    },
    {
      id: 'dies-natalis',
      title: 'Dies Natalis & Musyawarah Besar',
      category: 'Kelembagaan',
      divisionCode: 'BPH',
      schedulePlaceholder: 'Peringatan Tahunan • Kampus 1 UTY',
      summary:
        'Peringatan hari jadi HIMATIKA UTY dan Dies Natalis ke-24 Universitas Teknologi Yogyakarta serta forum Musyawarah Besar untuk evaluasi dan regenerasi kepengurusan.',
      highlights: [
        'Refleksi perjalanan HIMATIKA UTY sejak 18 Juni 2007',
        'Sinergi perayaan Dies Natalis ke-24 UTY',
        'Laporan pertanggungjawaban & estafet kabinet',
      ],
      image: '/images/event-dies-natalis-24.jpg',
      imagePlaceholderLabel: 'Poster Dies Natalis 24 UTY',
    },
    {
      id: 'kominfo-campaign',
      title: 'HIMAPODS & Publikasi Media Digital',
      category: 'Media & Branding',
      divisionCode: 'KOMINFO',
      schedulePlaceholder: 'Rutin Sepanjang Periode 2025/2026',
      summary:
        'Pengelolaan kanal resmi @himatikauty (Instagram, TikTok, YouTube), siniar HIMAPODS, serta kampanye peringatan hari nasional seperti Hari Sumpah Pemuda 28 Oktober 2026.',
      highlights: [
        'Tayang resmi di Instagram, TikTok & YouTube @himatikauty',
        'Publikasi kreatif peringatan hari besar & info prodi',
        'Portal rekrutmen resmi recruit.himatikauty.or.id',
      ],
      image: '/images/event-sumpah-pemuda.jpg',
      imagePlaceholderLabel: 'Publikasi Hari Sumpah Pemuda HIMATIKA UTY',
    },
    {
      id: 'mabora',
      title: 'Makrab / MABORA & Kaderisasi',
      category: 'Kaderisasi',
      divisionCode: 'PSDM',
      schedulePlaceholder: '[PLACEHOLDER: Bulan / Tanggal Pelaksanaan MABORA]',
      summary:
        'Malam Keakraban dan Malam Kolaborasi untuk menyambut mahasiswa baru Informatika UTY sekaligus mempererat kekeluargaan lintas angkatan.',
      highlights: [
        'Pengenalan lingkungan Prodi Informatika UTY',
        'Kolaborasi dan bonding mahasiswa baru',
        'Pengembangan kepemimpinan & upgrading pengurus',
      ],
      image: '/images/himatika-activity.png',
      imagePlaceholderLabel: 'Dokumentasi Kegiatan HIMATIKA UTY',
    },
    {
      id: 'hilearns',
      title: 'HiLearns & Riset Informatika',
      category: 'Akademik & IT',
      divisionCode: 'RISTEK',
      schedulePlaceholder: '[PLACEHOLDER: Jadwal Rutin Pelatihan HiLearns]',
      summary:
        'Program pembelajaran pemrograman, workshop perangkat lunak, dan eksplorasi teknologi terbaru yang digerakkan langsung oleh Divisi RISTEK.',
      highlights: [
        'Materi pemrograman dan rekayasa perangkat lunak',
        'Update berita teknologi & bahasa pemrograman',
        'Persiapan mahasiswa menghadapi kompetisi IT',
      ],
      image: '/images/himatika-ristek.png',
      imagePlaceholderLabel: 'Tim RISTEK HIMATIKA UTY',
    },
  ] as ProgramItem[],

  gallery: [
    {
      id: 'gal-1',
      title: 'Informatics Talk: Beyond AI',
      caption: '18 Desember 2026 • Ruang Sidang Lt. 3 Kampus 1 UTY',
      tag: 'Seminar IT',
      image: '/images/event-informatics-talk.jpg',
    },
    {
      id: 'gal-2',
      title: 'BANCAKAN 2026 by JogjaDevs',
      caption: '19 Desember 2026 • 20+ Sesi Paralel & Komunitas Teknologi',
      tag: 'Kolaborasi',
      image: '/images/event-bancakan-2026.jpg',
    },
    {
      id: 'gal-3',
      title: 'Dies Natalis 24 UTY',
      caption: 'Publikasi resmi HIMATIKA UTY — Kabinet Renaisance',
      tag: 'Kelembagaan',
      image: '/images/event-dies-natalis-24.jpg',
    },
    {
      id: 'gal-4',
      title: 'Hari Sumpah Pemuda 2026',
      caption: '28 Oktober 2026 • Kampanye Digital Divisi KOMINFO',
      tag: 'Publikasi',
      image: '/images/event-sumpah-pemuda.jpg',
    },
    {
      id: 'gal-5',
      title: 'Aktivitas & Tim HIMATIKA UTY',
      caption: 'Dokumentasi kebersamaan pengurus periode 2025/2026',
      tag: 'Internal',
      image: '/images/himatika-activity.png',
    },
  ] as GalleryItem[],

  achievements: [
    {
      id: 'ach-1',
      title: '[PLACEHOLDER: Prestasi Mahasiswa / Lomba IT 1]',
      detail: '[PLACEHOLDER: Nama tim, kategori kompetisi, dan tingkat nasional/regional]',
      year: '[PLACEHOLDER: Tahun]',
    },
    {
      id: 'ach-2',
      title: '[PLACEHOLDER: Prestasi Mahasiswa / Lomba IT 2]',
      detail: '[PLACEHOLDER: Nama tim, kategori kompetisi, dan penyelenggara]',
      year: '[PLACEHOLDER: Tahun]',
    },
    {
      id: 'ach-3',
      title: '[PLACEHOLDER: Karya / Kontribusi Organisasi 3]',
      detail: '[PLACEHOLDER: Deskripsi singkat pencapaian atau publikasi HIMATIKA UTY]',
      year: '[PLACEHOLDER: Tahun]',
    },
  ] as AchievementItem[],

  contact: {
    campusAddress:
      'Kampus 1 Universitas Teknologi Yogyakarta, Jl. Siliwangi (Ring Road Utara), Jombor, Sleman, Daerah Istimewa Yogyakarta',
    secretariatDetail: '[PLACEHOLDER: Detail Gedung / Lantai / Ruang Sekretariat HIMATIKA UTY]',
    email: 'himatikauty@gmail.com',
    contactPerson: '0858-4234-7599 (Bonaventura Yuan Arya S — CP Informatics Talk)',
    website: 'https://www.himatikauty.or.id',
    socials: [
      { label: 'Instagram', handle: '@himatikauty', url: 'https://www.instagram.com/himatikauty/' },
      { label: 'TikTok', handle: '@himatikauty', url: 'https://www.tiktok.com/@himatikauty' },
      { label: 'YouTube', handle: '@HimatikaUty', url: 'https://www.youtube.com/@HimatikaUty' },
      { label: 'Rekrutmen', handle: 'recruit.himatikauty.or.id', url: 'https://recruit.himatikauty.or.id' },
      { label: 'Website', handle: 'himatikauty.or.id', url: 'https://www.himatikauty.or.id' },
    ],
  },
};
