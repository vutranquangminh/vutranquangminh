"use client";

import Image from "next/image";
import { profile } from "@/app/data/profile";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

/** The round portrait; tapping it opens the full photo in a dialog. Used by the portfolio hero and /card. */
export default function AvatarPreview({ size, className, subtitle }: { size: number; className?: string; subtitle?: string }) {
  return (
    <Dialog>
      <DialogTrigger
        aria-label={`View photo of ${profile.name}`}
        className="shrink-0 cursor-zoom-in rounded-full transition-opacity outline-none hover:opacity-90 focus-visible:ring-2 focus-visible:ring-silver/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <Image src="/assets/avatar.jpg" alt={`Portrait of ${profile.name}`} width={size} height={size} priority className={cn("rounded-full object-cover", className)} />
      </DialogTrigger>
      <DialogContent className="gap-4 p-4 sm:max-w-md sm:p-5">
        <DialogHeader className="pr-8">
          <DialogTitle className="font-heading text-lg leading-snug font-semibold">{profile.name}</DialogTitle>
          <DialogDescription>{subtitle ?? profile.title}</DialogDescription>
        </DialogHeader>
        <Image
          src="/assets/avatar.jpg"
          alt={`Portrait of ${profile.name}`}
          width={640}
          height={640}
          sizes="(max-width: 640px) 90vw, 420px"
          className="aspect-square h-auto w-full rounded-xl bg-panel-2 object-cover ring-1 ring-line"
        />
      </DialogContent>
    </Dialog>
  );
}
