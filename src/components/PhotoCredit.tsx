"use client";

import { useLanguage } from "@/components/LanguageProvider";
import type { PhotoAttribution } from "@/lib/media";

export function PhotoCredit({ photo }: { photo: PhotoAttribution }) {
  const { copy } = useLanguage();
  return (
    <p className="fine-print photo-credit">
      {copy.photoCredit}:{" "}
      <a href={photo.stadium_photo_page} target="_blank" rel="noopener noreferrer">
        {photo.stadium_photo_author}
      </a>
      {" · "}
      {photo.stadium_photo_license_url ? (
        <a href={photo.stadium_photo_license_url} target="_blank" rel="noopener noreferrer">
          {photo.stadium_photo_license}
        </a>
      ) : (
        photo.stadium_photo_license
      )}
      {" · "}
      {copy.photoResized}
    </p>
  );
}
