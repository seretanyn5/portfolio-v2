import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>404</h1>
      <h2>Halaman Tidak Ditemukan</h2>

      <p>
        Maaf, halaman yang kamu cari tidak dapat ditemukan.
        Silakan kembali ke halaman utama untuk melanjutkan.
      </p>

      <Link href="/">← Kembali ke Beranda</Link>
    </main>
  );
}
