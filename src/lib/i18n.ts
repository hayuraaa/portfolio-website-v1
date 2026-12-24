export const LANGS = ["en", "id"] as const;
export type Lang = (typeof LANGS)[number];

/** English lives at the root, Indonesian under /id. */
export function href(lang: Lang, path: string) {
  if (lang === "en") return path;
  return path === "/" ? "/id" : `/id${path}`;
}

/** The Indonesian text when asked for and filled in, otherwise the main one. */
export function pick(lang: Lang, main: string | null, indonesian: string | null | undefined) {
  return (lang === "id" && indonesian) || main;
}

const en = {
  nav: { work: "Work", explore: "Explore", about: "About", resume: "Resume" },
  skip: "Skip to content",
  theme: "Switch light or dark mode",
  hero: {
    hello: "Hello, I'm",
    // One at a time under the greeting. Edit freely; keep them short and true.
    lines: [
      "I design and build web applications",
      "I explore AI and machine learning",
      "I support open knowledge at Wikimedia",
      "In my free time, I play MOBA games",
      "I travel to discover new places",
    ],
    // Beside the greeting. The formal bio (Admin → Profil) is on /about.
    meet: "Nice to meet you!",
    intro:
      "I'm an IT officer by day and a builder at heart: web apps, AI experiments and platforms for Indonesia's local languages. I like taking on messy problems and turning them into things people enjoy using.",
    based: "Based in",
    focus: "Currently",
    focusValue: "IT Officer at Wikimedia Indonesia",
    available: "Available for work",
  },
  work: {
    title: "Selected work",
    more: "More work",
    back: "All work",
    code: "Code",
    demo: "Visit site",
    paper: "Read paper",
    builtWith: "Built with",
    completed: "Completed",
    type: "Type",
    next: "Next project",
    empty: "Projects are on their way. Check back soon.",
    openImage: "Open image",
  },
  categories: {} as Record<string, string>,
  explore: {
    title: "Explore",
    intro: "What I write, what I'm learning, and what I pick up along the way.",
    tabs: { blog: "Blog", certificates: "Certificates", travel: "Travel" },
    travel: "Places I've been. Open a photo for the story behind it.",
    blog: "Technical notes, and personal writing mostly in Indonesian.",
    certificates: "Courses, certifications and awards. Verify links go to the issuer.",
    verify: "Verify",
    view: "View certificate",
    expired: "Expired",
    validUntil: "Valid until",
    empty: "Nothing here yet. Check back soon.",
    minutes: "min read",
    close: "Close",
    previous: "Previous photo",
    next: "Next photo",
    link: "Learn more",
  },
  post: { back: "All posts", older: "Older", newer: "Newer" },
  about: {
    hello: "Hello,",
    iam: "I'm",
    title: "About",
    work: "Experience",
    education: "Education",
    now: "Now",
    contact: "Let's talk",
    contactNote: "A project, a role, or just a question. Tell me a bit about it and I'll reply by email.",
  },
  form: {
    name: "Name",
    email: "Email",
    subject: "Subject (optional)",
    message: "Message",
    send: "Send message",
    sending: "Sending…",
    thanks: "Thanks, message received.",
    thanksNote: "I'll read it and reply to the email you gave.",
  },
  footer: { old: "Previous website", line: "Woven in Medan, Indonesia" },
};

export type Dictionary = typeof en;

const id: Dictionary = {
  nav: { work: "Karya", explore: "Jelajah", about: "Tentang", resume: "Resume" },
  skip: "Langsung ke isi",
  theme: "Ganti mode terang atau gelap",
  hero: {
    hello: "Halo, saya",
    lines: [
      "Saya merancang dan membangun aplikasi web",
      "Saya mendalami AI dan machine learning",
      "Saya aktif berkontribusi di Wikimedia",
      "Di waktu luang, saya bermain game MOBA",
      "Saya gemar menjelajahi tempat baru",
    ],
    meet: "Senang bertemu kamu!",
    intro:
      "Sehari-hari saya IT officer yang hobi membuat sesuatu: aplikasi web, eksperimen AI, dan platform untuk bahasa daerah. Saya suka mengurai masalah yang rumit menjadi hal yang enak dipakai.",
    based: "Tinggal di",
    focus: "Saat ini",
    focusValue: "IT Officer di Wikimedia Indonesia",
    available: "Terbuka untuk pekerjaan",
  },
  work: {
    title: "Karya pilihan",
    more: "Karya lainnya",
    back: "Semua karya",
    code: "Kode",
    demo: "Buka situs",
    paper: "Baca publikasi",
    builtWith: "Dibuat dengan",
    completed: "Selesai",
    type: "Jenis",
    next: "Proyek berikutnya",
    empty: "Proyek sedang disiapkan. Silakan kembali lagi nanti.",
    openImage: "Buka gambar",
  },
  categories: {
    "Web Application": "Aplikasi Web",
    "Mobile App": "Aplikasi Mobile",
    "AI & Data": "AI & Data",
    Research: "Riset",
    Tech: "Teknologi",
    Personal: "Personal",
    Certification: "Sertifikasi",
    Course: "Kursus",
    Award: "Penghargaan",
  },
  explore: {
    title: "Jelajah",
    intro: "Yang saya tulis, yang sedang saya pelajari, dan yang saya temukan di perjalanan.",
    tabs: { blog: "Blog", certificates: "Sertifikat", travel: "Perjalanan" },
    travel: "Tempat yang pernah saya datangi. Buka fotonya untuk membaca ceritanya.",
    blog: "Catatan teknis, sebagian dalam bahasa Inggris, dan tulisan personal.",
    certificates: "Kursus, sertifikasi, dan penghargaan. Tautan verifikasi menuju situs penerbit.",
    verify: "Verifikasi",
    view: "Lihat sertifikat",
    expired: "Kedaluwarsa",
    validUntil: "Berlaku sampai",
    empty: "Belum ada isinya. Silakan kembali lagi nanti.",
    minutes: "menit baca",
    close: "Tutup",
    previous: "Foto sebelumnya",
    next: "Foto berikutnya",
    link: "Selengkapnya",
  },
  post: { back: "Semua tulisan", older: "Lebih lama", newer: "Lebih baru" },
  about: {
    hello: "Halo,",
    iam: "saya",
    title: "Tentang",
    work: "Pengalaman",
    education: "Pendidikan",
    now: "Sekarang",
    contact: "Mari mengobrol",
    contactNote: "Soal proyek, pekerjaan, atau sekadar bertanya. Ceritakan sedikit, nanti saya balas lewat email.",
  },
  form: {
    name: "Nama",
    email: "Email",
    subject: "Subjek (opsional)",
    message: "Pesan",
    send: "Kirim pesan",
    sending: "Mengirim…",
    thanks: "Terima kasih, pesanmu sudah masuk.",
    thanksNote: "Akan saya baca dan balas ke email yang kamu tulis.",
  },
  footer: { old: "Website sebelumnya", line: "Ditenun di Medan, Indonesia" },
};

const dictionaries: Record<Lang, Dictionary> = { en, id };

export const t = (lang: Lang) => dictionaries[lang];
