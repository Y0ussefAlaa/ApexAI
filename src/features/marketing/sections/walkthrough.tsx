/**
 * Walkthrough — the intro video under the hero (plays by itself, loops, no controls).
 * Shows the real video as soon as public/videos/apex-demo.mp4 exists
 * (settings in src/config/media.ts, guide in docs/video.md);
 * until then, a placeholder with "coming soon".
 */
import { useLocale, useTranslations } from "next-intl";
import { CornerMarks } from "@/components/layout/corner-marks";
import { Eyebrow } from "@/components/layout/eyebrow";
import { Section } from "@/components/layout/section";
import { PlayBadge } from "@/components/ui/play-badge";
import { VideoPlayer, type VideoCaption } from "@/components/ui/video-player";
import { introVideo } from "@/config/media";
import { sectionIds } from "@/config/site";
import { routing } from "@/i18n/routing";
import { isPublicFileAvailable } from "@/lib/public-files";

export function Walkthrough() {
  const t = useTranslations("Walkthrough");
  const common = useTranslations("Common");
  const languageName = useTranslations("LocaleSwitcher.names");
  const locale = useLocale();

  const hasVideo = isPublicFileAvailable(introVideo.src);
  const webm = isPublicFileAvailable(introVideo.webm) ? introVideo.webm : undefined;
  const poster = isPublicFileAvailable(introVideo.poster) ? introVideo.poster : undefined;
  const captions: VideoCaption[] = routing.locales
    .filter((l) => isPublicFileAvailable(introVideo.captions[l]))
    .map((l) => ({ src: introVideo.captions[l], srcLang: l, label: languageName(l) }));

  return (
    <Section id={sectionIds.walkthrough} bordered={false} className="py-12 md:pt-18 md:pb-16">
      <div className="flex items-center justify-between gap-4">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <p className="font-display text-label text-muted-foreground ltr:uppercase rtl:tracking-normal">
          {common("sampleData")}
        </p>
      </div>

      <div className="relative mt-3">
        <CornerMarks />
        <div className="aspect-video overflow-hidden border border-line/10 bg-card">
          {hasVideo ? (
            <VideoPlayer
              src={introVideo.src}
              webm={webm}
              poster={poster}
              captions={captions}
              defaultCaption={locale}
              volume={introVideo.volume}
              label={t("videoLabel")}
              errorText={t("loadError")}
            />
          ) : (
            <div className="grid size-full place-items-center">
              <div className="flex flex-col items-center gap-4">
                <PlayBadge className="opacity-60" />
                <p className="text-meta text-muted-foreground">{t("comingSoon")}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
