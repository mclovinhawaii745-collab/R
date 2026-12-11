import React from "react";
import {AbsoluteFill, Audio, Sequence, staticFile} from "remotion";
import {sceneList, Subtitles} from "./common";
import {Intro, Age, School, Break, Shop, Music, Outro} from "./scenes";

const comps = [Intro, Age, School, Break, Shop, Music, Outro];
const FPS = 30;

export const Video: React.FC = () => (
  <AbsoluteFill style={{background: "#000"}}>
    {sceneList.map((s, i) => {
      const C = comps[i];
      const from = Math.round(s.start * FPS);
      const dur = Math.round(s.end * FPS) - from;
      return (
        <Sequence key={s.id} from={from} durationInFrames={dur}>
          <C />
        </Sequence>
      );
    })}
    <Subtitles />
    <Audio src={staticFile("voice.mp3")} />
  </AbsoluteFill>
);
