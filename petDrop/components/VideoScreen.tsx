
import React from "react";
import YoutubePlayer from "react-native-youtube-iframe";
import { Dimensions } from "react-native";

interface VideoScreenProps {
  videoId: string;
  width?: number | `${number}%`;
}

export default function VideoScreen({
  videoId,
  width = Dimensions.get("window").width * 0.75,
}: VideoScreenProps) {

  const screenWidth = Dimensions.get("window").width;

  const playerWidth =
    typeof width === "string"
      ? screenWidth * (parseFloat(width) / 100)
      : width;

  const playerHeight = playerWidth * 9 / 16;

  return (
    <YoutubePlayer
      height={playerHeight}
      width={width}
      play={false}
      videoId={videoId}
    />
  );
}
