import Kartu from "@/components/Kartu";

export const metadata = {
  title: "Tentang",
  description: "Cerita, hobi, dan cita-cita Farisah Aqilah Azka.",
};

export default function TentangPage() {
  return (
    <main className="mx-auto w-full max-w-5xl space-y-6 px-4 py-10">
      <Kartu judul="Tentang Saya">
        <p className="leading-7 text-muted-foreground">
          Saya Farisah Aqilah Azka, siswa kelas X SMK yang tertarik pada web
          development dan desain UI/UX. Saya senang belajar melalui proyek dan
          terus mengembangkan kemampuan di bidang teknologi dan kreativitas.
        </p>
      </Kartu>
      <div className="grid gap-6 md:grid-cols-2">
        <Kartu judul="Hobi">
          <ul className="list-inside list-disc space-y-2 text-muted-foreground">
            <li>Menggambar</li>
            <li>Mendengarkan musik</li>
            <li>Membaca</li>
          </ul>
        </Kartu>
        <Kartu judul="Cita-cita">
          <p className="leading-7 text-muted-foreground">
            Menjadi UI/UX Designer dan Web Developer.
          </p>
        </Kartu>
      </div>
    </main>
  );
}
