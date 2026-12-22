/* Video player, the way SATistics does it: a thumbnail with a play button that swaps itself for the
   YouTube player when pressed. Nothing loads from YouTube's player until then.
   mountPlayer(box, { id, title }) fills box; a missing id hides it. videoId(url) reads the id from a watch link. */
(function () {
  "use strict";
  window.videoId = function (url) {
    try { return new URL(url).searchParams.get("v") || ""; } catch (_) { return ""; }
  };
  window.mountPlayer = function (box, video) {
    box.textContent = "";
    if (!video || !video.id) { box.hidden = true; return; }
    box.hidden = false;
    const thumb = document.createElement("button");
    thumb.type = "button"; thumb.className = "player-thumb";
    thumb.setAttribute("aria-label", "Play video: " + video.title);
    const img = document.createElement("img");
    img.src = "https://i.ytimg.com/vi/" + video.id + "/hqdefault.jpg"; img.alt = ""; img.loading = "lazy";
    const play = document.createElement("span"); play.className = "player-play"; play.setAttribute("aria-hidden", "true");
    thumb.append(img, play);
    thumb.addEventListener("click", () => {
      const frame = document.createElement("iframe");
      frame.src = "https://www.youtube-nocookie.com/embed/" + video.id + "?autoplay=1&rel=0";
      frame.title = video.title;
      frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      frame.allowFullscreen = true;
      box.replaceChildren(frame);
    });
    box.append(thumb);
  };
})();
