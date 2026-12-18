const localProjectImages = new Map([
  ["halaman-profil", "/itugas-1.png"],
  ["responsive-profile-card", "/tugas-2.png"],
  ["interactive-digital-profile", "/tugas-3.png"],
  ["responsif-profile-card", "/tugas-2.png"],
])

export function getProjectImage(project) {
  return localProjectImages.get(project.slug) || project.gambar_url || "/file.svg"
}
