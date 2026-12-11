import React from "react";
import {Composition} from "remotion";
import {Video} from "./Video";
import timings from "./timings.json";

export const FPS = 30;
export const Root: React.FC = () => (
  <Composition
    id="Part1"
    component={Video}
    durationInFrames={Math.ceil(timings.duration * FPS)}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
