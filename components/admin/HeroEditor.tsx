"use client";
import { useEffect, useState } from "react";
import { ArrowLeft, Save, Loader2, RotateCcw } from "lucide-react";
import { heroDefaults } from "@/components/sections/HeroSlider";
import { loadSupabase } from "@/lib/supabase-config";
import { Field, SingleImage } from "./fields";
import { card, Note } from "./ui";

type Slide = { eyebrow: string; title1: string; title2: string; text: string; image?: string; alt?: string };

/** Edit the homepage hero: the single opening banner (text and photo). */
export default function HeroEditor({ onClose }: { onClose: () => void }) {
  const [video, setVideo] = useState<Slide>({ ...heroDefaults.video, title1: heroDefaults.video.title[0], title2: heroDefaults.video.title[1] });
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    (async () => {
      const sb = await loadSupabase();
      const { data } = await sb!.from("content").select("data").eq("key", "page:hero").maybeSingle();
      const d = data?.data as { video?: Partial<Slide> } | undefined;
      if (d?.video) setVideo((v) => ({ ...v, ...d.video }));
    })();
  }, []);

  const save = async () => {
    setBusy(true); setMsg(null);
    const sb = await loadSupabase();
    const { error } = await sb!.from("content").upsert({ key: "page:hero", kind: "page", data: { video, slides: [] }, deleted: false, updated_at: new Date().toISOString() });
    setBusy(false);
    setMsg(error ? { kind: "err", text: `Not saved: ${error.message}` } : { kind: "ok", text: "Saved. Press “Publish changes” to put it live." });
  };
  const reset = async () => {
    if (!window.confirm("Go back to the original hero text and photo?")) return;
    const sb = await loadSupabase();
    await sb!.from("content").delete().eq("key", "page:hero");
    setVideo({ ...heroDefaults.video, title1: heroDefaults.video.title[0], title2: heroDefaults.video.title[1] });
    setMsg({ kind: "ok", text: "Reset. Press “Publish changes” to put the original back." });
  };

  const slideFields = (s: Slide, onChange: (p: Partial<Slide>) => void) => (
    <div className="grid sm:grid-cols-2 gap-4">
      <Field label="Small line above the title" value={s.eyebrow} onChange={(v) => onChange({ eyebrow: v })} />
      <div />
      <Field label="Title (first line)" value={s.title1} onChange={(v) => onChange({ title1: v })} />
      <Field label="Title (second line)" value={s.title2} onChange={(v) => onChange({ title2: v })} />
      <div className="sm:col-span-2"><Field label="Text" rows={2} value={s.text} onChange={(v) => onChange({ text: v })} /></div>
    </div>
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button onClick={onClose} className="inline-flex items-center gap-1 text-brand font-semibold"><ArrowLeft className="w-4 h-4" /> Back</button>
        <div className="flex gap-2">
          <button onClick={reset} className="btn btn-outline !py-2"><RotateCcw className="w-4 h-4" /> Reset</button>
          <button onClick={save} disabled={busy} className="btn btn-primary !py-2">{busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save</button>
        </div>
      </div>
      <h2 className="text-2xl font-semibold">Homepage hero banner</h2>
      <p className="text-sm text-muted">The big banner at the top of the homepage. The first title is the page’s main heading (H1), so keep your main keyword in it.</p>
      {msg && <Note kind={msg.kind}>{msg.text}</Note>}

      <section className={`${card} p-5 sm:p-6 space-y-4`}>
        <h3 className="text-xl font-semibold">Opening photo</h3>
        {slideFields(video, (p) => setVideo((v) => ({ ...v, ...p })))}
        <SingleImage label="Opening hero photo" src={video.image ?? ""} alt={video.alt ?? ""} folder="hero" name={video.title1 || "hero"} hint="Use a portrait photo without text for the mobile hero." onChange={(image, alt) => setVideo((v) => ({ ...v, image: image || heroDefaults.video.image, alt }))} />
      </section>
      <div className="flex justify-end"><button onClick={save} disabled={busy} className="btn btn-primary">{busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} Save</button></div>
    </div>
  );
}
