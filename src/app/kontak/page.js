import FormKontak from "@/components/FormKontak";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = {
  title: "Kontak",
  description: "Hubungi Farisah Aqilah Azka melalui formulir kontak.",
};

export default function Kontak() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold text-primary md:text-4xl">
        Hubungi Saya
      </h1>
      <div className="mt-6 grid gap-6 md:grid-cols-[2fr_1fr]">
        <Card>
          <CardContent>
            <FormKontak />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-primary">
              Temukan Saya di
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://github.com/seretanyn5"
                  target="_blank"
                  rel="noreferrer"
                  className="text-aksen hover:underline"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/touscane"
                  target="_blank"
                  rel="noreferrer"
                  className="text-aksen hover:underline"
                >
                  Instagram: touscane
                </a>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}