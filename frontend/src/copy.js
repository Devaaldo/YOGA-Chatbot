// Every user-facing string, Indonesian first. Keys are the same in both.
export const COPY = {
  id: {
    tagline: 'Asisten wisata Yogyakarta',
    nav: { ask: 'Tanya YOGA', regions: 'Kabupaten' },
    hero: {
      title: 'Mau ke mana di Jogja?',
      lead: (n) =>
        `Tanya YOGA pakai bahasa sehari-hari. Jawabannya diambil dari ${n ? n.toLocaleString('id-ID') + ' ' : ''}tempat di DIY, lengkap dengan harga tiket dan lokasinya.`,
      placeholder: 'Contoh: pantai murah di Gunungkidul',
      submit: 'Tanya',
    },
    regions: {
      title: 'Lima kabupaten dan kota',
      lead: 'Setiap wilayah punya karakternya sendiri. Pilih satu dan YOGA langsung mencarikan tempatnya.',
      count: (n) => `${n} tempat di katalog`,
      ask: (name) => `Tanya YOGA soal ${name}`,
      items: {
        Sleman: { about: 'Lereng Merapi, hutan pinus Kaliurang, dan candi-candi di sekitar Prambanan.', question: 'Candi di Sleman' },
        'Kota Yogyakarta': { about: 'Kraton, Tugu, Malioboro, dan kampung-kampung di sekitarnya.', question: 'Wisata di Kota Yogyakarta' },
        Bantul: { about: 'Parangtritis, gumuk pasir, dan pantai-pantai di pesisir selatan.', question: 'Pantai di Bantul' },
        Gunungkidul: { about: 'Pantai karang di selatan dan perbukitan karst.', question: 'Pantai di Gunungkidul' },
        'Kulon Progo': { about: 'Perbukitan Menoreh dengan puncak-puncak untuk melihat matahari terbit.', question: 'Bukit di Kulon Progo' },
      },
    },
    footer: {
      data: 'Data: dataset wisata Indonesia dari Kaggle, dilengkapi Geoapify. 2.559 tempat setelah lokasi kembar digabung.',
      art: 'Ilustrasi digambar sebagai vektor untuk YOGA.',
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
    nav: { ask: 'Ask YOGA', regions: 'Regencies' },
    hero: {
      title: 'Where to in Jogja?',
      lead: (n) =>
        `Ask YOGA in plain words. Answers come from ${n ? n.toLocaleString('en-US') + ' ' : ''}places across the province, with ticket prices and locations.`,
      placeholder: 'For example: cheap beaches in Gunungkidul',
      submit: 'Ask',
    },
    regions: {
      title: 'Five regencies and the city',
      lead: 'Each area has its own character. Pick one and YOGA finds places there.',
      count: (n) => `${n} places in the catalogue`,
      ask: (name) => `Ask YOGA about ${name}`,
      items: {
        Sleman: { about: 'The slopes of Merapi, the pine forests of Kaliurang, and the temples around Prambanan.', question: 'Temples in Sleman' },
        'Kota Yogyakarta': { about: 'The Kraton, Tugu, Malioboro and the neighbourhoods around them.', question: 'Places to visit in Kota Yogyakarta' },
        Bantul: { about: 'Parangtritis, the sand dunes, and the beaches along the south coast.', question: 'Beaches in Bantul' },
        Gunungkidul: { about: 'Coral beaches in the south and limestone karst hills.', question: 'Beaches in Gunungkidul' },
        'Kulon Progo': { about: 'The Menoreh hills, with peaks for watching the sunrise.', question: 'Hilltops (bukit) in Kulon Progo' },
      },
    },
    footer: {
      data: 'Data: an Indonesian tourism dataset from Kaggle, enriched with Geoapify. 2,559 places after merging duplicate locations.',
      art: 'Illustrations drawn as vectors for YOGA.',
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
