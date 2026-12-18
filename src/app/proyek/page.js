import { Suspense } from "react";
import { connection } from "next/server";
import FilterProyek from "@/components/FilterProyek";
import { supabase } from "@/lib/supabase";

export const metadata = {
  title: "Proyek",
  description: "Kumpulan hasil belajar dan proyek karya Farisah Aqilah Azka.",
};

async function DaftarProyekData() {
  await connection();
  const { data: proyek, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at");

  return (
    <>
      {error && (
        <p className="mt-8 rounded-xl border border-dashed border-input p-6 text-center text-aksen">
          Data proyek gagal dimuat: {error.message}
        </p>
      )}
      {proyek && proyek.length === 0 && (
        <p className="mt-8 rounded-xl border border-dashed border-input p-6 text-center text-muted-foreground">
          Belum ada proyek di database.
        </p>
      )}
      {proyek && proyek.length > 0 && <FilterProyek proyek={proyek} />}
    </>
  );
}

export default function DaftarProyek() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold text-primary md:text-4xl">Proyek Saya</h1>
      <p className="mt-3 text-lg text-muted-foreground">
        Kumpulan hasil belajar saya di Kelas Industri UBIG. Klik kartu untuk melihat detailnya.
      </p>
      <Suspense fallback={<p className="mt-8 text-muted-foreground">Memuat proyek...</p>}>
        <DaftarProyekData />
      </Suspense>
    </main>
  );
}