import React from "react";
import { Composition } from "remotion";
import { KingslandShort, KINGSLAND_FRAMES } from "./videos/kingsland/Bridge";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="KingslandShort" component={KingslandShort} durationInFrames={KINGSLAND_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
