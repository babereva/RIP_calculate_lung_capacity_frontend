import type { SyntheticEvent } from "react";

export const DEFAULT_IMAGE = "/DefaultImage.png";
export const DEFAULT_VIDEO = "/DefaultVideo.mp4";

export const setDefaultImage = (event: SyntheticEvent<HTMLImageElement>) => {
  const image = event.currentTarget;
  if (!image.src.endsWith(DEFAULT_IMAGE)) {
    image.src = DEFAULT_IMAGE;
  }
};

export const setDefaultVideo = (event: SyntheticEvent<HTMLVideoElement>) => {
  const video = event.currentTarget;
  if (!video.src.endsWith(DEFAULT_VIDEO)) {
    video.src = DEFAULT_VIDEO;
    video.poster = DEFAULT_IMAGE;
  }
};
