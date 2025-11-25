import { Innertube } from "youtubei.js";

async function getPlaylist(url) {
  const playlistId = url.match(/list=([a-zA-Z0-9_-]+)/)[1];

  const yt = await Innertube.create();
  const playlist = await yt.getPlaylist(playlistId);

  // Only call getContinuation() if YouTube returned a continuation token
  if (playlist.has_continuation) {
    await playlist.getContinuation();
  }

  playlist.videos.forEach(v => {
    console.log(`${v.title} → https://www.youtube.com/watch?v=${v.id}`);
  });
}

// getPlaylist("https://www.youtube.com/playlist?list=PLrL_PSQ6q063TCFPEnZXoZpAt3Adhuhsb");
// getPlaylist("https://www.youtube.com/playlist?list=PLwLSw1_eDZl1LD32XCdnl1QuvZFoQaIl_")
