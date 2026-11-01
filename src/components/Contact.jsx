export default function Contact() {
  return (
    <section id="kontak" className="contact-section">
      <h1>Hubungi saya</h1>

      <div className="contact-container">
        <form className="contact-form">
          <label htmlFor="nama">Nama lengkap</label>
          <input
            id="nama"
            name="nama"
            type="text"
            placeholder="masukan nama lengkap anda"
            required
          />

          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="nama@contoh.com"
            required
          />

          <label htmlFor="telepon">Nomor HP</label>
          <input
            id="telepon"
            name="telepon"
            type="tel"
            placeholder="masukkan nomer telepon anda"
            required
          />

          <label htmlFor="keperluan">Keperluan</label>
          <select id="keperluan" name="keperluan" defaultValue="" required>
            <option value="" disabled>
              Pilih keperluan
            </option>
            <option>Kerja sama</option>
            <option>Project</option>
            <option>Pertanyaan</option>
            <option>Lainnya</option>
          </select>

          <label htmlFor="pesan">Pesan</label>
          <textarea
            id="pesan"
            name="pesan"
            placeholder="Tulis pesan Anda di sini..."
            required
          />

          <button type="submit">Kirim Pesan</button>
        </form>

        <div className="contact-info">
          <h2>Temukan Saya di</h2>

          <div>
            <h3>GitHub</h3>
            <a
              href="https://github.com/seretanyn5"
              target="_blank"
              rel="noreferrer"
            >
              seretanyn5
            </a>
          </div>

          <div>
            <h3>Instagram</h3>
            <a
              href="https://instagram.com/sardonicnomour"
              target="_blank"
              rel="noreferrer"
            >
              sardonicnomour
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
