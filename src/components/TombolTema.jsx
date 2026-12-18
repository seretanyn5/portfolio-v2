"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export default function TombolTema() {
  const [gelap, setGelap] = useState(false);

  useEffect(() => {
    const tersimpan = localStorage.getItem("tema") === "gelap";
    document.documentElement.classList.toggle("dark", tersimpan);
    const frame = requestAnimationFrame(() => setGelap(tersimpan));
    return () => cancelAnimationFrame(frame);
  }, []);

  function gantiTema() {
    const temaGelap = document.documentElement.classList.toggle("dark");
    localStorage.setItem("tema", temaGelap ? "gelap" : "terang");
    setGelap(temaGelap);
  }

  return (
    <Button
      type="button"
      onClick={gantiTema}
      variant="outline"
      className="border-white bg-transparent text-white hover:bg-aksen hover:text-white"
    >
      {gelap ? "Mode Terang" : "Mode Gelap"}
    </Button>
  );
}
