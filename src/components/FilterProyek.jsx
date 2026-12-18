"use client";

import { useState } from "react";
import ProyekCard from "@/components/ProyekCard";
import { Button } from "@/components/ui/button";

const daftarKategori = ["Semua", "HTML", "CSS", "JavaScript", "Next.js"];

export default function FilterProyek({ proyek }) {
  const [kategori, setKategori] = useState("Semua");
  const [kata, setKata] = useState("");
  const kataKecil = kata.toLowerCase();

  const hasil = proyek.filter((p) => {
    if (!p || typeof p !== "object") return false;

    const cocokKategori = kategori === "Semua" || p.kategori === kategori;
    const judul = typeof p.judul === "string" ? p.judul.toLowerCase() : "";
    const deskripsi =
      typeof p.deskripsi === "string" ? p.deskripsi.toLowerCase() : "";
    const cocokJudul = judul.includes(kataKecil);
    const cocokDeskripsi = deskripsi.includes(kataKecil);
    const cocokKata = cocokJudul || cocokDeskripsi;
    return cocokKategori && cocokKata;
  });

  return (
    <div className="mt-8 w-full">
      <div className="flex flex-wrap gap-2">
        {daftarKategori.map((k) => (
          <Button
            key={k}
            type="button"
            onClick={() => setKategori(k)}
            variant={kategori === k ? "default" : "outline"}
          >
            {k}
          </Button>
        ))}
      </div>

      <div className="mt-6">
        <label htmlFor="cari" className="block font-semibold">
          Cari proyek
        </label>
        <input
          type="text"
          id="cari"
          value={kata}
          onChange={(e) => setKata(e.target.value)}
          placeholder="Contoh: kalkulator"
          className="mt-1 w-full rounded-lg border border-input bg-background p-2 md:w-80"
        />
        {kata !== "" && (
          <Button
            type="button"
            onClick={() => setKata("")}
            variant="link"
            className="mt-2 block px-0 text-aksen"
          >
            Hapus pencarian
          </Button>
        )}
        <p className="mt-4 text-sm text-muted-foreground">
          Menampilkan {hasil.length} dari {proyek.length} proyek
        </p>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {hasil.map((item) => (
          <ProyekCard key={item.slug} proyek={item} />
        ))}
      </div>

      {hasil.length === 0 && (
        <p className="mt-6 rounded-xl border border-dashed border-input p-6 text-center text-muted-foreground">
          Belum ada proyek yang cocok.
        </p>
      )}
    </div>
  );
}
