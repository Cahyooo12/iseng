import { University, ScheduleItem, Sponsor } from './types';

export const UNIVERSITIES: University[] = [
  { name: "Univ. AMIKOM Yogyakarta", logo: "https://kadowisudaku.com/wp-content/uploads/2018/01/logo-amikom.png", description: "Creative Economy Park", url: "https://home.amikom.ac.id/" },
  { name: "Univ. Gadjah Mada", logo: "https://ugm.ac.id/wp-content/uploads/2022/11/LOGO-UGM-BAKU-tnp-back-grou-300x300.jpg", description: "World Class University", url: "https://ugm.ac.id/" },
  { name: "Univ. Negeri Yogyakarta", logo: "https://www.uny.ac.id/sites/default/files/inline-images/logo-uny.png", description: "Kampus Pendidikan", url: "https://www.uny.ac.id/" },
  { name: "UPN Veteran Yogyakarta", logo: "https://www.upnyk.ac.id/public/frontend/images/logo-upn.png", description: "Kampus Bela Negara", url: "https://www.upnyk.ac.id/" },
  { name: "Univ. Ahmad Dahlan", logo: "https://uad.ac.id/wp-content/uploads/logo-warna.png", description: "Moral & Intelektual", url: "https://uad.ac.id/" },
  { name: "Univ. Islam Indonesia", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSMbbjCSlIhL38Sa15kqBkUa88BtAbHwdvrg&s", description: "Excellent University", url: "https://www.uii.ac.id/" },
  { name: "Univ. Diponegoro", logo: "https://feb.undip.ac.id/wp-content/uploads/2021/09/undip-png.png", description: "Riset Universitas", url: "https://undip.ac.id/" },
  { name: "Univ. Sebelas Maret", logo: "https://uns.ac.id/id/wp-content/uploads/2023/06/cropped-cropped-logo-uns-biru-1.webp", description: "Kampus Benteng Pancasila", url: "https://uns.ac.id/" },
];

export const SPONSORS: Sponsor[] = [
  { name: "Bank BRI", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/BANK_BRI_logo.svg/2560px-BANK_BRI_logo.svg.png", tier: "platinum" },
  { name: "Ruangguru", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Ruangguru_Logo.svg/2560px-Ruangguru_Logo.svg.png", tier: "gold" },
  { name: "Telkomsel", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Telkomsel_2021_icon.svg/1200px-Telkomsel_2021_icon.svg.png", tier: "gold" },
  { name: "Indomie", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Indomie_logo.svg/1200px-Indomie_logo.svg.png", tier: "silver" },
  { name: "Pocari Sweat", logo: "https://upload.wikimedia.org/wikipedia/id/1/1a/Logo_Pocari_Sweat.png", tier: "silver" },
  { name: "Gramedia", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Gramedia_Project_Logo.png/1200px-Gramedia_Project_Logo.png", tier: "silver" },
];

export const SCHEDULE: ScheduleItem[] = [
  { time: "09:00", title: "Opening Ceremony", description: "Sambutan Kepala Sekolah & Hiburan Pembuka", icon: "🎉" },
  { time: "09:30", title: "Expo University Open", description: "Jelajahi 50+ Booth Universitas Favoritmu", icon: "🚀" },
  { time: "12:00", title: "Talkshow: Gen Z Career", description: "Tips memilih jurusan anti-salah jurusan", icon: "🎤" },
  { time: "13:30", title: "Doorprize & Closing", description: "Pengundian hadiah menarik untuk peserta", icon: "🎁" },
];
