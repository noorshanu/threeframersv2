const CLOUDINARY_CLOUD = "upbhhk6h";

/** Public Cloudinary portfolio clips (collection: data sharing). */
export function cloudinaryVideoUrl(version: string, publicId: string) {
  const path = `${version}/${encodeURIComponent(publicId)}`;
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD}/video/upload/q_auto,f_mp4,c_limit,w_1080/${path}`;
}

export const viralShortClips = [
  cloudinaryVideoUrl("v1795971744", "REEL_3"),
  cloudinaryVideoUrl("v1795971965", "1129"),
  cloudinaryVideoUrl("v1795975040", "1129_1"),
  cloudinaryVideoUrl("v1795975013", "1129_1_2"),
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
  cloudinaryVideoUrl("v1795971309", "LANDER_1_F"),
  cloudinaryVideoUrl(
    "v1795968345",
    "Saas_work_-_for_max_1080p_h264",
  ),
] as const;

export const spotlightClip = cloudinaryVideoUrl(
  "v1795968345",
  "Intro_edit_with_motion_graphics_-_Creative_navin_144p_h264",
);