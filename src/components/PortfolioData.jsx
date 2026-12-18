import ProyekCard from "@/components/ProyekCard";
import SkillCard from "@/components/SkillCard";
import { supabase } from "@/lib/supabase";
import { connection } from "next/server";

export async function SkillsData() {
  await connection();
  const { data: skills, error } = await supabase
    .from("skills")
    .select("*")
    .order("id");

  return (
    <section className="mt-8 rounded-xl border border-border bg-card p-6 shadow-sm">
      <h2 className="mb-4 text-2xl font-bold text-primary">Keahlian</h2>
      {error && <p className="text-aksen">Data keahlian gagal dimuat: {error.message}</p>}
      {skills && skills.length === 0 && (
        <p className="text-muted-foreground">Belum ada data keahlian.</p>
      )}
      {skills && skills.length > 0 && (
        <div className="grid gap-4 md:grid-cols-3">
          {skills.map((skill) => (
            <SkillCard key={skill.id ?? skill.nama} nama={skill.nama} level={skill.level} />
          ))}
        </div>
      )}
    </section>
  );
}

export async function ProyekTerbaruData() {
  await connection();
  const { data: proyekTerbaru, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(3);

  return (
    <section className="mt-10">
      <h2 className="mb-4 text-2xl font-bold text-primary">Proyek Terbaru</h2>
      {error && <p className="text-aksen">Data proyek gagal dimuat: {error.message}</p>}
      {proyekTerbaru && proyekTerbaru.length === 0 && (
        <p className="text-muted-foreground">Belum ada proyek di database.</p>
      )}
      {proyekTerbaru && proyekTerbaru.length > 0 && (
        <div className="grid gap-6 md:grid-cols-3">
          {proyekTerbaru.map((item) => (
            <ProyekCard key={item.slug} proyek={item} />
          ))}
        </div>
      )}
    </section>
  );
}
