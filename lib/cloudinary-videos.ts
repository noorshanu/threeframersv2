const CLOUDINARY_CLOUD = "upbhhk6h";

/** Public Cloudinary portfolio clips (collection: data sharing). */
export function cloudinaryVideoUrl(version: string, publicId: string) {
  const path = `${version}/${encodeURIComponent(publicId)}`;
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD}/video/upload/q_auto,f_mp4,c_limit,w_1080/${path}`;
}

/** Portrait / reel clips for the viral (9:16) grid. */
export const viralShortClips = [
  cloudinaryVideoUrl("v1795971744", "REEL_3"),
  cloudinaryVideoUrl("v1795975039", "1129_1_1"),
  cloudinaryVideoUrl("v1795971235", "AD_V3_draft_1"),
  cloudinaryVideoUrl("v1795971309", "LANDER_1_F"),
] as const;

/** Landscape / long-form sample from the same Cloudinary collection. */
export const viralWideClip = cloudinaryVideoUrl(
  "v1795968344",
  "Saas_edit_for_promotion_-_Creative_navin_1080p_h264",
);

export const longFormClips = [
  cloudinaryVideoUrl(
    "v1795968883",
    "How_to_Build_a_V-TAPER_in_90_Days_Become_UNRECOGNIZABLE_-_The_Masculine_Lab_1080p_h264",
  ),
  cloudinaryVideoUrl("v1795968450", "Friend_from_TX_USA_1"),
  cloudinaryVideoUrl(
    "v1795968345",
    "Saas_work_-_for_max_1080p_h264",
  ),
] as const;

/** Landscape clips for Work (Chaos In) — incl. 1129 + 1129_1 wide edits. */
export const workClips = [
  cloudinaryVideoUrl(
    "v1795968345",
    "Saas_edit_-_Creative_navin_720p_h264",
  ),
  cloudinaryVideoUrl("v1795971048", "Sample_snaak"),
  cloudinaryVideoUrl("v1795971965", "1129"),
  cloudinaryVideoUrl("v1795975040", "1129_1"),
] as const;

export const spotlightClip = cloudinaryVideoUrl(
  "v1795968345",
  "Intro_edit_with_motion_graphics_-_Creative_navin_144p_h264",
);