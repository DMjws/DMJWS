export const site = {
  name: "JWS Wedding",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://jwswedding.com",
  description: "JWS Wedding membantu perencanaan pernikahan, pemilihan vendor, dan koordinasi hari-H di Jakarta, Bekasi, dan area layanan yang telah dikonfirmasi.",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6281234567890",
  nav: [
    ["Portofolio", "/#portfolio"], ["Layanan", "/#services"], ["Wedding Tracker", "/#journey"],
    ["Rekanan Vendor", "/#partners"], ["Semua Vendor", "/#partners"], ["Venue", "/#venue"],
    ["Tentang", "/#about"], ["Testimoni", "/#testimonials"], ["FAQ", "/#faq"],
    ["Artikel", "/articles/"], ["Kontak", "/#contact"]
  ] as const
};
export const services = [
  {title:"Day-of Coordination",description:"Koordinasi vendor, rundown, technical meeting, gladi resik, dan pelaksanaan hari-H sesuai ruang lingkup layanan yang disepakati.",href:"/#contact"},
  {title:"Full Planning",description:"Pendampingan perencanaan pernikahan mulai dari konsep, timeline, anggaran, pemilihan vendor hingga koordinasi acara.",href:"/#contact"},
  {title:"Custom Package",description:"Layanan yang disesuaikan dengan kebutuhan, konsep, adat, skala acara, dan anggaran setiap pasangan.",href:"/#contact"}
];
export const faqs = [
  ["Kapan waktu terbaik menghubungi wedding organizer?","Sebaiknya hubungi wedding organizer sedini mungkin agar jadwal, kebutuhan, dan pilihan vendor dapat direncanakan dengan baik."],
  ["Apa perbedaan Full Planning dan Day-of Coordination?","Full Planning mencakup pendampingan persiapan yang lebih menyeluruh. Day-of Coordination berfokus pada koordinasi menjelang dan saat hari pernikahan. Detail layanan mengikuti paket dan kontrak resmi."],
  ["Apakah JWS Wedding melayani pernikahan di luar Jakarta dan Bekasi?","Silakan hubungi tim JWS Wedding untuk mengonfirmasi ketersediaan layanan berdasarkan lokasi, tanggal, dan kebutuhan acara."],
  ["Apakah wajib menggunakan vendor rekanan?","Pilihan vendor mengikuti ketentuan paket dan kesepakatan layanan. Konsultasikan kebutuhan Anda kepada tim JWS Wedding."],
  ["Bagaimana cara berkonsultasi?","Gunakan tombol konsultasi atau WhatsApp pada website untuk menghubungi tim JWS Wedding."]
];
