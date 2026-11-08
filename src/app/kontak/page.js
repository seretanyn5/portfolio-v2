import FormKontak from "@/components/FormKontak";

export const metadata = {
  title: "Kontak",
  description: "Hubungi Farisah Aqilah Azka melalui formulir kontak.",
};

export default function Kontak() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold text-utama dark:text-white md:text-4xl">
        Hubungi Saya
      </h1>
      <div className="mt-6 grid gap-6 md:grid-cols-[2fr_1fr]">
        <section className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-800">
          <FormKontak />
        </section>
        <aside className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-800">
          <h2 className="text-xl font-bold">Temukan Saya di</h2>
          <div className="mt-4">
            <h3 className="font-semibold">GitHub</h3>
            <a className="text-aksen underline" href="https://github.com/seretanyn5" target="_blank" rel="noreferrer">
              seretanyn5
            </a>
          </div>
          <div className="mt-4">
            <h3 className="font-semibold">Instagram</h3>
            <a className="text-aksen underline" href="https://instagram.com/touscane" target="_blank" rel="noreferrer">
              touscane
            </a>
          </div>
        </aside>
      </div>
    </main>
  );
}