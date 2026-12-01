import React from "react";
import { CalculateMetadataFunction, Composition, staticFile } from "remotion";
import { getAudioDurationInSeconds } from "@remotion/media-utils";
import { Main } from "./Main";
import { CHAPTERS } from "./data";
import { MainProps, layout, parseSrt } from "./lib";

const FPS = 60;

const calculateMetadata: CalculateMetadataFunction<MainProps> = async () => {
  const chapters = await Promise.all(
    CHAPTERS.map(async (c) => {
      const [audioDur, raw] = await Promise.all([
        getAudioDurationInSeconds(staticFile(c.audio)),
        fetch(staticFile(c.srt)).then((r) => r.text()),
      ]);
      return { audioDur, cues: parseSrt(raw) };
    })
  );
  return { durationInFrames: layout(chapters, FPS).total, props: { chapters } };
};

export const Root: React.FC = () => (
  <Composition
    id="DB-Cooper-Evidence-Never-Found"
    component={Main}
    width={1920}
    height={1080}
    fps={FPS}
    durationInFrames={FPS * 10}
    defaultProps={{ chapters: [] } as MainProps}
    calculateMetadata={calculateMetadata}
  />
);