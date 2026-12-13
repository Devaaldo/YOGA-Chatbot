// Every user-facing string, Indonesian first. Keys match cleanly across id and en.
export const REGENCIES = ['Sleman', 'Kota Yogyakarta', 'Bantul', 'Gunungkidul', 'Kulon Progo']

export function buildTripQuery({ regency = '', category = '', budget = '', duration = 'places', custom = '' }, lang = 'id') {
  if (custom.trim()) return custom.trim()
  if (lang === 'en') {
    const area = regency ? `in ${regency}` : 'in Yogyakarta'
    if (duration !== 'places') {
      const cat = category ? ` ${category}` : ''
      return `${duration}${cat} ${area}`
    }
    return [budget, category || 'places', area].filter(Boolean).join(' ')
  }
  const area = regency ? `di ${regency}` : 'di Yogyakarta'
  if (duration !== 'places') {
    const cat = category ? ` ${category}` : ' wisata'
    const bud = budget ? ` ${budget}` : ''
    return `Rencana ${duration}${cat}${bud} ${area}`
  }
  const head = category ? category[0].toUpperCase() + category.slice(1) : 'Wisata'
  const bud = budget ? ` ${budget}` : ''
  return `${head}${bud} ${area}`
}

export const COPY = {
  id: {
    tagline: 'Asisten wisata Yogyakarta',
    nav: {
      discover: 'Jelajahi',
      popular: 'Populer',
      about: 'Sumbu Filosofi',
      regencies: 'Lima Wilayah',
      highlights: 'Sorotan',
      chatPage: 'Peta & Chat',
      searchLabel: 'Cari destinasi',
      menuLabel: 'Buka menu navigasi',
      homeLabel: 'Kembali ke beranda',
    },
    hero: {
      title: 'Jelajahi Jogja',
      lead: (n) =>
        `Tanya YOGA pakai bahasa sehari-hari. Jawaban langsung dicari dari ${n ? n.toLocaleString('id-ID') + ' ' : '2.559 '}tempat di DIY beserta harga tiket dan koordinatnya.`,
      cta: 'Mulai bertanya',
      eyebrow: (n) => `Sugeng rawuh · ${n ? n.toLocaleString('id-ID') : '2.559'} tempat di DIY`,
      askLabel: 'Tanya YOGA',
      askPlaceholder: 'Tanya apa saja, mis. pantai sepi di Gunungkidul',
      orPick: 'Atau pilih',
      statLabel: 'tempat di 5 wilayah DIY',
      axisChip: 'Merapi sampai Parangkusumo',
      pillRegency: 'Mau ke mana?',
      pillCategory: 'Jenis wisata',
      pillBudget: 'Anggaran',
      pillSubmit: 'Cari',
    },
    popular: {
      title: 'Destinasi populer',
      lead: 'Empat tempat dengan ulasan terbanyak di katalog YOGA, dari utara hingga pesisir selatan.',
      viewAll: 'Lihat semua di peta',
      kicker: 'Pilihan pengunjung',
      openOnMap: 'Lihat di peta',
      prev: 'Destinasi sebelumnya',
      next: 'Destinasi berikutnya',
      askByCategory: 'Tanya per kategori',
      categories: [
        { id: 'beach', label: 'Pantai', query: 'Pantai di Yogyakarta' },
        { id: 'temple', label: 'Candi', query: 'Candi di Sleman' },
        { id: 'nature', label: 'Wisata alam', query: 'Wisata alam di Yogyakarta' },
        { id: 'museum', label: 'Museum', query: 'Museum di Kota Yogyakarta' },
        { id: 'hills', label: 'Bukit', query: 'Bukit di Kulon Progo' },
        { id: 'culinary', label: 'Kuliner', query: 'Kuliner di Yogyakarta' },
      ],
    },
    about: {
      label: 'Sumbu Filosofi',
      titleLines: ['Lebih dekat', 'dengan Jogja'],
      cta: 'Buka peta 2.559 titik',
      reliefTitle: 'Relief 3D Sumbu Filosofi',
      reliefHint: 'Geser untuk memutar 3D',
      body: (n) =>
        `Dari lereng Merapi hingga pesisir Samudra Hindia, katalog YOGA merangkum ${n ? n.toLocaleString('id-ID') : '2.559'} tempat wisata di Daerah Istimewa Yogyakarta. Tanyakan pantai murah, candi sepi, museum kota, atau susun rencana perjalanan singkat dalam satu percakapan.`,
    },
    regions: {
      label: 'Lima wilayah',
      titleLines: ['Lima wilayah,', 'satu katalog'],
      intro: 'Setiap kabupaten dan kota menyimpan karakter lanskap berbeda. Pilih salah satu, lalu tanya langsung ke YOGA.',
      prev: 'Wilayah sebelumnya',
      next: 'Wilayah berikutnya',
      count: (n) => `${n} tempat di katalog`,
      ask: 'Tanya YOGA',
      items: {
        Sleman: {
          about: 'Lereng Merapi, hutan pinus Kaliurang, dan kompleks candi bersejarah di sisi utara.',
          question: 'Candi di Sleman',
        },
        'Kota Yogyakarta': {
          about: 'Sumbu Tugu, Malioboro, Kraton, serta museum dan kampung cagar budaya di pusat kota.',
          question: 'Museum di Kota Yogyakarta',
        },
        Bantul: {
          about: 'Gumuk pasir Parangkusumo, garis pantai selatan, dan desa wisata kriya serta perbukitan.',
          question: 'Pantai di Bantul',
        },
        Gunungkidul: {
          about: 'Tebing karst dramatis, gugusan pantai berpasir putih, dan gua alam di pesisir tenggara.',
          question: 'Pantai murah di Gunungkidul',
        },
        'Kulon Progo': {
          about: 'Perbukitan Menoreh berkabut, puncak pandang matahari terbit, dan waduk tenang di barat.',
          question: 'Bukit di Kulon Progo',
        },
      },
    },
    highlights: {
      label: 'Sorotan destinasi',
      titleLines: ['Cerita dari', 'penjuru DIY'],
      prev: 'Sorotan sebelumnya',
      next: 'Sorotan berikutnya',
      cta: 'Tanya YOGA soal ini',
      items: [
        {
          regency: 'Gunungkidul',
          tag: 'Pantai & Tebing Karst',
          title: 'Deretan karang selatan dari Kesirat hingga Wediombo',
          summary: 'Garis pantai selatan Gunungkidul menawarkan tebing karang tinggi, teluk tenang, dan tarif masuk terjangkau di hampir setiap pintu pantai.',
          question: 'Pantai murah di Gunungkidul',
        },
        {
          regency: 'Sleman',
          tag: 'Candi & Lereng Merapi',
          title: 'Jalur candi kuno dan udara sejuk kaki Gunung Merapi',
          summary: 'Mulai dari gugusan Prambanan dan Ratu Boko di timur hingga taman hutan Kaliurang serta gardu pandang Merapi di utara.',
          question: 'Candi dan wisata alam di Sleman',
        },
        {
          regency: 'Kota Yogyakarta',
          tag: 'Warisan & Museum',
          title: 'Menyusuri poros Tugu, Malioboro, dan tembok Kraton',
          summary: 'Jantung budaya Jogja memadukan bangunan cagar budaya, museum sejarah, pasar tradisional, dan wisata jalan kaki ramah anggaran.',
          question: 'Wisata sejarah di Kota Yogyakarta',
        },
        {
          regency: 'Bantul',
          tag: 'Gumuk Pasir & Pesisir',
          title: 'Senja di gumuk pasir Parangkusumo dan pantai selatan',
          summary: 'Kawasan Parangtritis hingga perbukitan Imogiri menghadirkan lanskap pasir vulkanik langka dan deretan pantai luas untuk sore hari.',
          question: 'Rencana 2 hari di Bantul',
        },
        {
          regency: 'Kulon Progo',
          tag: 'Perbukitan Menoreh',
          title: 'Kabut pagi di Waduk Sermo dan puncak Menoreh',
          summary: 'Wilayah barat menyuguhkan bentang waduk, air terjun bertingkat, dan punggungan bukit untuk menikmati matahari terbit.',
          question: 'Wisata alam di Kulon Progo',
        },
      ],
    },
    search: {
      kicker: 'Susun perjalanan',
      previewLabel: 'Pertanyaan yang dikirim ke YOGA',
      titleLines: ['Cari destinasi', 'di Jogja'],
      regencyLabel: 'Wilayah tujuan',
      regencyAll: 'Semua wilayah DIY',
      categoryLabel: 'Jenis wisata',
      categories: [
        { value: '', label: 'Semua jenis' },
        { value: 'pantai', label: 'Pantai' },
        { value: 'candi', label: 'Candi' },
        { value: 'alam', label: 'Wisata alam' },
        { value: 'museum', label: 'Museum' },
        { value: 'kuliner', label: 'Kuliner' },
      ],
      budgetLabel: 'Anggaran tiket',
      budgets: [
        { value: '', label: 'Semua tarif' },
        { value: 'gratis', label: 'Gratis' },
        { value: 'murah', label: 'Terjangkau' },
      ],
      durationLabel: 'Format hasil',
      durations: [
        { value: 'places', label: 'Daftar tempat teratas' },
        { value: '1 hari', label: 'Rencana 1 hari' },
        { value: '2 hari', label: 'Rencana 2 hari' },
        { value: '3 hari', label: 'Rencana 3 hari' },
      ],
      customLabel: 'Atau tanya bebas',
      customPlaceholder: 'Opsional: mis. air terjun sepi di Kulon Progo',
      submit: 'Tanya YOGA sekarang',
    },
    stats: {
      places: 'Tempat di katalog',
      regencies: 'Kabupaten & kota DIY',
      intents: 'Intent NLU terlatih',
      languages: 'Bahasa (ID & EN)',
    },
    scenes: {
      hero: 'Ilustrasi lanskap Yogyakarta sepanjang Sumbu Filosofi dengan Gunung Merapi dan Tugu Pal Putih saat senja',
      Sleman: 'Ilustrasi Candi Prambanan di Sleman dengan siluet Gunung Merapi dan hutan pinus Kaliurang',
      'Kota Yogyakarta': 'Ilustrasi Tugu Pal Putih dan atap joglo Kraton di Kota Yogyakarta pada senja biru',
      Bantul: 'Ilustrasi gumuk pasir Parangkusumo dan pantai selatan Bantul saat matahari terbenam',
      Gunungkidul: 'Ilustrasi tebing karst Pantai Kesirat di Gunungkidul menghadap Samudra Hindia',
      'Kulon Progo': 'Ilustrasi perbukitan Menoreh berkabut dan Waduk Sermo di Kulon Progo saat fajar',
      search: 'Ilustrasi minimalis joglo modern merah dan siluet Merapi di latar cerah',
    },
    chat: {
      launcher: 'Tanya YOGA',
      openFullPage: 'Peta & Layar Penuh',
      viewOnMap: 'Lihat di peta 2.559 titik',
      backHome: 'Beranda',
      minimize: 'Tutup obrolan',
      ready: (n) => `${n ? n.toLocaleString('id-ID') : '2.559'} tempat siap dicari`,
      newChat: 'Obrolan baru',
      emptyTitle: 'Mau ke mana di Jogja hari ini?',
      emptySub: 'Pilih contoh pertanyaan, pilih wilayah DIY, atau ketik langsung kebutuhan perjalananmu.',
      resetMap: 'Reset peta',
      mapBadge: (n, resCount) =>
        resCount
          ? `${resCount} hasil di peta`
          : `${n ? n.toLocaleString('id-ID') : '2.559'} titik \u00b7 Sumbu Filosofi`,
      tabChat: 'Obrolan',
      tabMap: 'Peta',
    },
    footer: {
      ctaTitle: 'Siap menyusun perjalanan ke Yogyakarta?',
      ctaLead: (n) =>
        `Jelajahi ${n ? n.toLocaleString('id-ID') : '2.559'} tempat wisata di peta interaktif atau tanyakan langsung ke YOGA dalam bahasa sehari-hari.`,
      ctaMap: 'Buka Peta & Chat',
      ctaQuick: 'Tanya cepat di sini',
      colExplore: 'Jelajahi',
      colRegencies: 'Lima wilayah',
      colCategories: 'Kategori populer',
      colAccess: 'Akses & sumber',
      localTimeLabel: 'Waktu Yogyakarta (WIB)',
      axisCoords: '7\u00b048\u2032S 110\u00b021\u2032E \u00b7 Sumbu Filosofi',
      backToTop: 'Kembali ke atas',
      wordmark: 'Yogyakarta',
      data: 'Data: dataset wisata Indonesia dari Kaggle, dilengkapi Geoapify. 2.559 tempat setelah lokasi kembar digabung.',
      art: 'Ilustrasi lanskap DIY dibuat khusus untuk YOGA.',
      code: 'Kode sumber',
    },
    langSwitch: 'English',
    intro: (n) =>
      n
        ? `Halo, aku YOGA. Tanya tempat wisata di Yogyakarta pakai bahasa sehari-hari, aku carikan dari ${n.toLocaleString('id-ID')} tempat di DIY.`
        : 'Halo, aku YOGA. Tanya tempat wisata di Yogyakarta pakai bahasa sehari-hari.',
    tryAsking: 'Contoh pertanyaan',
    examples: ['Pantai murah di Gunungkidul', 'Museum di Kota Yogyakarta', 'Candi di Sleman', 'Rencana 2 hari di Bantul'],
    placeholder: 'Tulis pertanyaanmu',
    send: 'Kirim',
    thinking: 'Mencari…',
    server: {
      checking: 'Menyambung ke server',
      waking: 'Server sedang dinyalakan. Biasanya butuh 30 sampai 60 detik.',
      up: 'Tersambung',
      down: 'Server YOGA tidak bisa dihubungi. Muat ulang halaman ini beberapa saat lagi.',
    },
    sendFailed: 'Pesan tidak terkirim karena server tidak menjawab. Coba kirim lagi.',
    placeIn: (tag, regency) => `${tag} di ${regency}`,
    free: 'Gratis',
    noPrice: 'Harga belum tercatat',
    noRating: 'Belum ada rating',
    ratingOf: (r, votes) => `${fmtDec(r, 'id-ID')} dari 5, ${votes.toLocaleString('id-ID')} ulasan`,
    mapTitle: 'Peta katalog',
    mapNote: 'Satu titik satu tempat. Garis putus-putus adalah Sumbu Filosofi, dari Merapi ke Laut Selatan.',
    mapWaiting: 'Peta muncul setelah server tersambung.',
    detail: {
      close: 'Tutup',
      noDescription: 'Belum ada deskripsi untuk tempat ini.',
      weekday: 'Tiket hari kerja',
      weekend: 'Tiket akhir pekan',
      rating: 'Rating',
      address: 'Alamat',
      phone: 'Telepon',
      website: 'Situs',
      maps: 'Buka di Google Maps',
    },
  },
  en: {
    tagline: 'Yogyakarta travel assistant',
    nav: {
      discover: 'Discover',
      popular: 'Popular',
      about: 'Philosophical Axis',
      regencies: 'Regencies',
      highlights: 'Highlights',
      chatPage: 'Map & Chat',
      searchLabel: 'Search destinations',
      menuLabel: 'Open navigation menu',
      homeLabel: 'Back to home',
    },
    hero: {
      title: 'Explore Jogja',
      lead: (n) =>
        `Ask YOGA in plain words. Answers are pulled live from ${n ? n.toLocaleString('en-US') + ' ' : '2,559 '}places across Yogyakarta with ticket prices and coordinates.`,
      cta: 'Start asking',
      eyebrow: (n) => `Sugeng rawuh · ${n ? n.toLocaleString('en-US') : '2,559'} places across DIY`,
      askLabel: 'Ask YOGA',
      askPlaceholder: 'Ask anything, e.g. quiet beaches in Gunungkidul',
      orPick: 'Or pick',
      statLabel: 'places in 5 DIY regencies',
      axisChip: 'Merapi to Parangkusumo',
      pillRegency: 'Where to?',
      pillCategory: 'Experience',
      pillBudget: 'Budget',
      pillSubmit: 'Search',
    },
    popular: {
      title: 'Popular destinations',
      lead: 'Four of the most reviewed destinations in the YOGA catalogue across the province.',
      viewAll: 'View all on map',
      kicker: "Visitors' picks",
      openOnMap: 'View on map',
      prev: 'Previous destination',
      next: 'Next destination',
      askByCategory: 'Ask by category',
      categories: [
        { id: 'beach', label: 'Beach', query: 'Beaches in Yogyakarta' },
        { id: 'temple', label: 'Temple', query: 'Temples in Sleman' },
        { id: 'nature', label: 'Nature', query: 'Nature spots in Yogyakarta' },
        { id: 'museum', label: 'Museum', query: 'Museums in Kota Yogyakarta' },
        { id: 'hills', label: 'Hills', query: 'Hilltops (bukit) in Kulon Progo' },
        { id: 'culinary', label: 'Culinary', query: 'Culinary in Yogyakarta' },
      ],
    },
    about: {
      label: 'Philosophical Axis',
      titleLines: ['Get closer', 'to Jogja'],
      cta: 'Open 2,559-point map',
      reliefTitle: 'Philosophical Axis 3D Relief',
      reliefHint: 'Drag to orbit 3D',
      body: (n) =>
        `From the slopes of Mount Merapi to the Indian Ocean coast, YOGA catalogues ${n ? n.toLocaleString('en-US') : '2,559'} destinations across the province. Ask for affordable beaches, quiet temples, city museums, or build a multi-day itinerary in plain language.`,
    },
    regions: {
      label: 'Five regencies',
      titleLines: ['Five regions,', 'one catalogue'],
      intro: 'Each regency and the city holds a distinct landscape. Pick one, then ask YOGA right away.',
      prev: 'Previous regency',
      next: 'Next regency',
      count: (n) => `${n} places in the catalogue`,
      ask: 'Ask YOGA',
      items: {
        Sleman: {
          about: 'The slopes of Merapi, pine forests of Kaliurang, and ancient temple complexes in the north.',
          question: 'Temples in Sleman',
        },
        'Kota Yogyakarta': {
          about: 'The Tugu axis, Malioboro, Kraton, and heritage neighbourhoods across the city core.',
          question: 'Museums in Kota Yogyakarta',
        },
        Bantul: {
          about: 'Parangkusumo sand dunes, wide south-coast beaches, and craft villages along the hills.',
          question: 'Beaches in Bantul',
        },
        Gunungkidul: {
          about: 'Limestone karst sea cliffs, white-sand coves, and caves along the southeastern shore.',
          question: 'Cheap beaches in Gunungkidul',
        },
        'Kulon Progo': {
          about: 'Misty Menoreh ridges, sunrise viewpoints, and the calm waters of Waduk Sermo in the west.',
          question: 'Hilltops (bukit) in Kulon Progo',
        },
      },
    },
    highlights: {
      label: 'Destination highlights',
      titleLines: ['Stories from', 'across Jogja'],
      prev: 'Previous highlight',
      next: 'Next highlight',
      cta: 'Ask YOGA about this',
      items: [
        {
          regency: 'Gunungkidul',
          tag: 'Karst Cliffs & Beaches',
          title: 'Southern limestone cliffs from Kesirat to Wediombo',
          summary: 'Gunungkidul pairs rugged karst headlands with sheltered coves and accessible entrance tickets across dozens of coastal stops.',
          question: 'Cheap beaches in Gunungkidul',
        },
        {
          regency: 'Sleman',
          tag: 'Temples & Merapi',
          title: 'Ancient temple spires beneath the slopes of Merapi',
          summary: 'Spanning Prambanan and Ratu Boko in the east up to the cool Kaliurang pine groves and Merapi viewpoints in the north.',
          question: 'Temples in Sleman',
        },
        {
          regency: 'Kota Yogyakarta',
          tag: 'Heritage & Museums',
          title: 'Tracing the axis from Tugu through Malioboro to the Kraton',
          summary: 'The cultural heart of the city blends royal heritage landmarks, history museums, and lively walking corridors.',
          question: 'Museums in Kota Yogyakarta',
        },
        {
          regency: 'Bantul',
          tag: 'Sand Dunes & Coast',
          title: 'Golden sunset along Parangkusumo dunes and the south shore',
          summary: 'Rare coastal sand dunes meet long southern beaches and scenic limestone ridges around Imogiri.',
          question: '2-day plan in Bantul',
        },
        {
          regency: 'Kulon Progo',
          tag: 'Menoreh Hills',
          title: 'Morning mist over Waduk Sermo and the Menoreh ridge',
          summary: 'The western highlands offer serene reservoir views, multi-tiered waterfalls, and sunrise hilltops away from city crowds.',
          question: 'Nature spots in Kulon Progo',
        },
      ],
    },
    search: {
      kicker: 'Plan a trip',
      previewLabel: 'Question sent to YOGA',
      titleLines: ['Search for', 'adventure'],
      regencyLabel: 'Destination area',
      regencyAll: 'All across DIY',
      categoryLabel: 'Experience type',
      categories: [
        { value: '', label: 'Any experience' },
        { value: 'beaches', label: 'Beaches' },
        { value: 'temples', label: 'Temples' },
        { value: 'nature', label: 'Nature spots' },
        { value: 'museums', label: 'Museums' },
        { value: 'culinary', label: 'Culinary' },
      ],
      budgetLabel: 'Ticket budget',
      budgets: [
        { value: '', label: 'Any budget' },
        { value: 'free', label: 'Free entry' },
        { value: 'cheap', label: 'Budget friendly' },
      ],
      durationLabel: 'Trip format',
      durations: [
        { value: 'places', label: 'Top ranked places' },
        { value: '1-day plan', label: '1-day itinerary' },
        { value: '2-day plan', label: '2-day itinerary' },
        { value: '3-day plan', label: '3-day itinerary' },
      ],
      customLabel: 'Or ask freely',
      customPlaceholder: 'Optional: e.g. quiet waterfalls in Kulon Progo',
      submit: 'Search adventure',
    },
    stats: {
      places: 'Places catalogued',
      regencies: 'Regencies & city',
      intents: 'Trained NLU intents',
      languages: 'Languages (ID & EN)',
    },
    scenes: {
      hero: 'Editorial illustration of Yogyakarta along the Philosophical Axis with Mount Merapi and Tugu Pal Putih at dusk',
      Sleman: 'Editorial illustration of Prambanan temples in Sleman with Mount Merapi and Kaliurang pines',
      'Kota Yogyakarta': 'Editorial illustration of Tugu Pal Putih and Kraton joglo roofs in Kota Yogyakarta at blue hour',
      Bantul: 'Editorial illustration of Parangkusumo sand dunes and the southern coast of Bantul at sunset',
      Gunungkidul: 'Editorial illustration of Pantai Kesirat karst cliffs in Gunungkidul overlooking the Indian Ocean',
      'Kulon Progo': 'Editorial illustration of misty Menoreh hills and Waduk Sermo in Kulon Progo at sunrise',
      search: 'Minimalist architectural illustration of a red modern Javanese joglo on stilts against misty Merapi',
    },
    chat: {
      launcher: 'Ask YOGA',
      openFullPage: 'Full Map View',
      viewOnMap: 'View on 2,559-point map',
      backHome: 'Back to Home',
      minimize: 'Close chat',
      ready: (n) => `${n ? n.toLocaleString('en-US') : '2,559'} places ready`,
      newChat: 'New chat',
      emptyTitle: 'Where to in Jogja today?',
      emptySub: 'Pick a prompt below, choose a regency, or type your own travel question.',
      resetMap: 'Reset view',
      mapBadge: (n, resCount) =>
        resCount
          ? `${resCount} results on map`
          : `${n ? n.toLocaleString('en-US') : '2,559'} places \u00b7 Philosophical Axis`,
      tabChat: 'Chat',
      tabMap: 'Map',
    },
    footer: {
      ctaTitle: 'Ready to plan your Yogyakarta trip?',
      ctaLead: (n) =>
        `Explore ${n ? n.toLocaleString('en-US') : '2,559'} destinations on the interactive map or ask YOGA directly in everyday words.`,
      ctaMap: 'Open Map & Chat',
      ctaQuick: 'Quick chat here',
      colExplore: 'Explore',
      colRegencies: 'Five regencies',
      colCategories: 'Popular categories',
      colAccess: 'Access & source',
      localTimeLabel: 'Yogyakarta time (WIB)',
      axisCoords: '7\u00b048\u2032S 110\u00b021\u2032E \u00b7 Philosophical Axis',
      backToTop: 'Back to top',
      wordmark: 'Yogyakarta',
      data: 'Data: an Indonesian tourism dataset from Kaggle, enriched with Geoapify. 2,559 places after merging duplicate locations.',
      art: 'DIY landscape illustrations created for YOGA.',
      code: 'Source code',
    },
    langSwitch: 'Bahasa Indonesia',
    intro: (n) =>
      n
        ? `Hi, I'm YOGA. Ask about places to visit in Yogyakarta in plain words and I'll search ${n.toLocaleString('en-US')} places across the province.`
        : "Hi, I'm YOGA. Ask about places to visit in Yogyakarta in plain words.",
    tryAsking: 'Try asking',
    examples: ['Cheap beaches in Gunungkidul', 'Museums in Kota Yogyakarta', 'Temples in Sleman', '2-day plan in Bantul'],
    placeholder: 'Type your question',
    send: 'Send',
    thinking: 'Searching…',
    server: {
      checking: 'Connecting to the server',
      waking: 'The server is starting up. This usually takes 30 to 60 seconds.',
      up: 'Connected',
      down: 'The YOGA server is not answering. Reload this page in a little while.',
    },
    sendFailed: 'Your message was not sent because the server did not answer. Try sending it again.',
    placeIn: (tag, regency) => `${tag} in ${regency}`,
    free: 'Free',
    noPrice: 'No price on record',
    noRating: 'No rating yet',
    ratingOf: (r, votes) => `${fmtDec(r, 'en-US')} out of 5, ${votes.toLocaleString('en-US')} reviews`,
    mapTitle: 'Catalogue map',
    mapNote: 'One dot per place. The dashed line is the Philosophical Axis, from Merapi to the southern sea.',
    mapWaiting: 'The map appears once the server is connected.',
    detail: {
      close: 'Close',
      noDescription: 'No description for this place yet.',
      weekday: 'Weekday ticket',
      weekend: 'Weekend ticket',
      rating: 'Rating',
      address: 'Address',
      phone: 'Phone',
      website: 'Website',
      maps: 'Open in Google Maps',
    },
  },
}

export const fmtDec = (n, locale) => n.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 })

export const rupiah = (n) => `Rp${n.toLocaleString('id-ID')}`

export function priceLabel(place, t) {
  if (!place.hasPrice || place.priceWeekday == null) return t.noPrice
  return place.priceWeekday === 0 ? t.free : rupiah(place.priceWeekday)
}
