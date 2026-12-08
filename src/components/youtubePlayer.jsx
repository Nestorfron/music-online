
import { useEffect, useRef } from "react";

export default function YouTubePlayer({ videoId }) {
  const containerRef = useRef(null);
  const playerRef = useRef(null);

  useEffect(() => {
    let player;

    function initializePlayer() {
      if (!window.YT || !containerRef.current) return;

      player = new window.YT.Player(containerRef.current, {
        width: "100%",
        height: "100%",
        videoId,
        playerVars: {
          autoplay: 0,
          controls: 1,
          playsinline: 1,
        },
      });

      playerRef.current = player;
    }

    if (window.YT?.Player) {
      initializePlayer();
    } else {
      window.onYouTubeIframeAPIReady = initializePlayer;

      if (!document.querySelector("#youtube-api")) {
        const script = document.createElement("script");
        script.id = "youtube-api";
        script.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(script);
      }
    }

    return () => {
      player?.destroy();
      playerRef.current = null;
    };
  }, [videoId]);

  return (
    <div style={{ width: "100%", aspectRatio: "16 / 9" }}>
      <div ref={containerRef} style={{ width: "100%", height: "100%" }} />
    </div>
  );
}
