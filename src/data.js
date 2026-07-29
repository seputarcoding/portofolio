import HeroImage from "/assets/hero-img.webp";

const Image = {
  HeroImage,
};

export default Image;

import Tools1 from "/assets/tools/vscode.png";
import Tools2 from "/assets/tools/android_studio.png";

import Tools4 from "/assets/tools/tailwind.png";
import Tools5 from "/assets/tools/bootstrap.png";
import Tools6 from "/assets/tools/js.png";

import Tools8 from "/assets/tools/github.png";

import Tools11 from "/assets/tools/figma.png";
import Tools12 from "/assets/tools/kotlin.png";
import Tools13 from "/assets/tools/firebase.png";
import Tools14 from "/assets/tools/html.png";
import Tools15 from "/assets/tools/css.png";
import Tools17 from "/assets/tools/php.png";

import Tools19 from "/assets/tools/mysql.png";


export const listTools = [
  {
    id: 1,
    gambar: Tools1,
    nama: "Visual Studio Code",
    ket: "Code Editor",
    dad: "100",
  },
  {
    id: 2,
    gambar: Tools2,
    nama: "Android Studio",
    ket: "Framework",
    dad: "200",
  },
  {
    id: 3,
    gambar: Tools4,
    nama: "Tailwind CSS",
    ket: "Framework",
    dad: "400",
  },
  {
    id: 4,
    gambar: Tools5,
    nama: "Bootstrap",
    ket: "Framework",
    dad: "500",
  },
  {
    id: 5,
    gambar: Tools6,
    nama: "Javascript",
    ket: "Language",
    dad: "600",
  },

  {
    id: 7,
    gambar: Tools8,
    nama: "Github",
    ket: "Repository",
    dad: "800",
  },
  {
    id: 11,
    gambar: Tools11,
    nama: "Figma",
    ket: "Design App",
    dad: "1100",
  },
  {
    id: 12,
    gambar: Tools12,
    nama: "Kotlin",
    ket: "Language",
    dad: "1200",
  },
  {
    id: 13,
    gambar: Tools13,
    nama: "Firebase",
    ket: "Framework",
    dad: "1300",
  },
  {
    id: 14,
    gambar: Tools14,
    nama: "HTML",
    ket: "Language",
    dad: "1400",
  },
  {
    id: 15,
    gambar: Tools15,
    nama: "CSS",
    ket: "Language",
    dad: "1500",
  },
  {
    id: 17,
    gambar: Tools17,
    nama: "PHP",
    ket: "Language",
    dad: "1700",
  },
  {
    id: 19,
    gambar: Tools19,
    nama: "MySql",
    ket: "Framework",
    dad: "1900",
  },
];

import Proyek1 from "/assets/proyek/proyek1.png";
import Proyek2 from "/assets/proyek/proyek2.png";


export const listProyek = [
  {
    id: 1,
    image: Proyek1,
    title: "Learning Management System Berbasis Laravel dan Android.",
    subtitle: "An online learning system that integrates a website...",
    fullDescription:"An online learning system that integrates a website for managing learning materials with an Android app for accessing materials, taking quizzes, and viewing assessment results digitally.",
    borderColor: "#3B82F6",
    gradient: "linear-gradient(145deg, #3B82F6, #000)",
    // Gunakan array 'links' untuk menampung banyak tombol
    links: [
      { label: "Source Code Admin", url: "https://github.com/bhki29/project-kp-fadmin.git" },
      { label: "Source Code Android", url: "https://github.com/bhki29/project-kp-android.git" }
    ],
    dad: "100",
  },
  {
    id: 2,
    image: Proyek2,
    title: "GreenScan AI: Smart Waste Detection Application",
    subtitle: "GreenScan AI is an AI-powered Android app...",
    fullDescription:"GreenScan AI is an AI-powered Android app developed to estimate the fill level of trash bins and detect organic and inorganic waste types using images from the camera or gallery.",
    borderColor: "#10B981",
    gradient: "linear-gradient(180deg, #10B981, #000)",
    // Format disamakan agar konsisten
    links: [
      { label: "Source Code", url: "https://github.com/bhki29/waste-detection.git" }
    ],
    dad: "200",
  },
];
