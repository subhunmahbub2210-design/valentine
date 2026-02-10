document.addEventListener("DOMContentLoaded", () => {
  const cover = document.getElementById("bookCover");
  const openBtn = document.getElementById("openBookBtn");
  const backBtn = document.getElementById("coverBackBtn");

  // Lock timeline until opened
  document.body.classList.add("timeline-locked");

  openBtn.addEventListener("click", () => {
    cover.classList.add("hide");
    document.body.classList.remove("timeline-locked");

    // music starts only after tap (browser-safe)
    const bg = document.getElementById("bgMusic");
    if (bg) bg.play().catch(()=>{});
  });

  // ✅ Back button
  backBtn.addEventListener("click", () => {
    window.location.href = "final.html"; // change if your previous page filename differs
  });
});


// timeline.js — builds cards + media grid + music toggle (browser-safe)

const memories = [
  {
  date: "18 Oct 2025",
  place: "Omegle 😭😂",
  caption: "Where i found you🌸",
  media: [
    { type: "img", src: "photos/d33.jpeg" },
    { type: "img", src: "photos/d1.jpeg" },   // 👈 now middle
    { type: "img", src: "photos/d34.jpeg" },
  ],
},
  {
    date: "1 Jan 2026",
    place: "Ocean road💗",
    caption: "First date (i was clumsy af nvm)🫠",
    media: [
      { type: "img", src: "photos/d2.jpeg" },
      { type: "img", src: "photos/d3.jpeg" },
    ],
  },
  {
    date: "10 Jan 2026",
    place: "One of the drives 🩷",
    caption: "Our fav vid🩷",
    // wider because it's only 1 video
    media: [
      { type: "video", src: "videos/v1.mp4", wide: true },
    ],
  },
  {
    date: "2 Jan 2026",
    place: "Redrocks beach🫶🏻",
    caption: "Best view best time; could’ve proposed me huh ☹️",
    // add v12 in the middle
    media: [
      { type: "img", src: "photos/d4.jpeg" },
      { type: "video", src: "videos/v12.mp4" },
      { type: "img", src: "photos/d5.jpeg" },
    ],
  },
  {
    date: "3 Jan 2026",
    place: "Mornington Penensula✨",
    caption: "I won the war ik its pretty but it was prettier with you hehe💗",
    // add v13 and keep the photo in middle
    media: [
      { type: "video", src: "videos/v2.mp4" },
      { type: "img", src: "photos/d6.jpeg" },
      { type: "video", src: "videos/v13.mp4" },
    ],
  },
  {
    date: "5 Jan 2026",
    place: "Waterfalls",
    caption: "The first time i saw waterfalls hehe🌸",
    // add v14 (kept alternating for nice look)
    media: [
      { type: "img", src: "photos/d7.jpeg" },
      { type: "video", src: "videos/v3.mp4" },
      { type: "video", src: "videos/v14.mp4" },
    ],
  },
  {
    date: "6 Jan 2026",
    place: "Melb City",
    caption: "First bouquet hehe🎀",
    // add d35 in the middle
    media: [
      { type: "img", src: "photos/d10.jpeg" },
      { type: "img", src: "photos/d35.jpeg" },
      { type: "img", src: "photos/d11.jpeg" },
    ],
  },
  {
    date: "8 Jan 2026",
    place: "Ocean Road 🌊",
    caption: "Your fav rasleela😭🫶🏻(btw i love this dress hehe iloveyou🩷",
    // keep video nicely placed (3 pics + 1 vid)
    media: [
      { type: "img", src: "photos/d12.jpeg" },
      { type: "video", src: "videos/v4.mp4" },
      { type: "img", src: "photos/d14.jpeg" },
    ],
  },
  {
    date: "10 Jan 2026",
    place: "Priv waterfall lol🫠",
    caption: "Too much mehnat to reach but worth it👯‍♀️",
    // add v15 in the middle
    media: [
      { type: "img", src: "photos/d15.jpeg" },
      { type: "video", src: "videos/v15.mp4" },
      { type: "img", src: "photos/d16.jpeg" },
    ],
  },
  {
    date: "18 Jan 2026",
    place: "Somewhere 😋🙏🏻",
    caption: "I love how you dont miss a change to give me flowers 🫠🎀",
    // add v16 + keep photo in middle
    media: [
      { type: "video", src: "videos/v5.mp4" },
      { type: "img", src: "photos/d17.jpeg" },
      { type: "video", src: "videos/v16.mp4" },
    ],
  },
  {
    date: "18 Jan 2026",
    place: "Best beach after redrocks😋",
    caption: "I love these pictures 🫠🫶🏻",
    media: [
      { type: "img", src: "photos/d18.jpeg" },
      { type: "video", src: "videos/v6.mp4" },
      { type: "img", src: "photos/d19.jpeg" },
    ],
  },
  {
    date: "18 Jan 2026",
    place: "Best unplanned night ✨",
    caption: "The first tme we saw shooting stars together and one of the best memories of us✨💗",
    // (kept as you gave: 2 photos + 1 video)
    media: [
      { type: "img", src: "photos/d31.jpeg" },
      { type: "video", src: "videos/v11.mp4" },
      { type: "img", src: "photos/d32.jpeg" },
    ],
  },
  {
    date: "22 Jan 2026",
    place: "Fav pics huhuhu😭",
    caption: "BEST PICTURES😭",
    // you wrote 2 but listed 3; keeping all 3 so nothing gets lost
    media: [
      { type: "img", src: "photos/d20.jpeg" },
      { type: "img", src: "photos/d21.jpeg" },
      { type: "img", src: "photos/d22.jpeg" },
    ],
  },
  {
    date: "22 Jan 2026",
    place: "Another Fav pics huhuhu😭",
    caption: "We look good in mirror selfies😋",
    // add d36 (kept in middle for nicer look)
    media: [
      { type: "img", src: "photos/d23.jpeg" },
      { type: "img", src: "photos/d36.jpeg" },
      { type: "img", src: "photos/d24.jpeg" },
    ],
  },
  {
    date: "22 Jan 2026",
    place: "Melb City👯‍♀️🌸",
    caption: "I got the best bf who takes pictures like…..🫴🏻💗",
    media: [
      { type: "img", src: "photos/d27.jpeg" },
      { type: "video", src: "videos/v7.mp4" },
      { type: "img", src: "photos/d28.jpeg" },
    ],
  },
  {
    date: "23 Jan 2026",
    place: "Do i need to say anything?😋",
    caption: "I love this day😭",
    // add d37 in middle
    media: [
      { type: "img", src: "photos/d25.jpeg" },
      { type: "img", src: "photos/d37.jpeg" },
      { type: "img", src: "photos/d26.jpeg" },
    ],
  },
  {
    date: "25 Jan 2026",
    place: "My place 🫶🏻",
    caption: "I love to cook for you hehe and i love when you feed me💗✨",
    // add v17 + keep photo middle
    media: [
      { type: "video", src: "videos/v8.mp4" },
      { type: "img", src: "photos/d29.jpeg" },
      { type: "video", src: "videos/v17.mp4" },
    ],
  },
  {
    date: "30 Jan 2026",
    place: "Melb City 🩷",
    caption: "A very unplanned but cutest vid✨🌸",
    // add d38 and v18, keep photo middle
    media: [
      { type: "video", src: "videos/v9.mp4" },
      { type: "img", src: "photos/d38.jpeg" },
      { type: "video", src: "videos/v18.mp4" },
    ],
  },
  {
    date: "2 Feb 2026",
    place: "Melb City🫶🏻✨",
    caption: "Never expected this good time and this good view hehe💗✨",
    // make video wider so it eats space
    media: [
      { type: "img", src: "photos/d30.jpeg" },
      { type: "video", src: "videos/v10.mp4", wide: true },
    ],
  },
];

function rot(i){
  const arr = [-2.2, 1.6, -1.1, 2.1, -0.8, 1.2];
  return arr[i % arr.length] + "deg";
}

function el(tag, className){
  const node = document.createElement(tag);
  if (className) node.className = className;
  return node;
}

function buildCard(item, idx){
  const card = el("section", "mem-card");

  const meta = el("div", "mem-meta");
  const date = el("div", "mem-date");
  date.textContent = `📅 ${item.date}`;
  const place = el("div", "mem-place");
  place.textContent = `📍 ${item.place}`;
  meta.appendChild(date);
  meta.appendChild(place);

  const cap = el("div", "mem-caption");
  cap.textContent = `💬 ${item.caption}`;

  const grid = el("div", "mem-grid");

  item.media.forEach((m, i) => {
    const pol = el("figure", "polaroid");
    pol.style.setProperty("--rot", rot(idx + i));

    if (m.wide) pol.classList.add("wide");

    const mediaWrap = el("div", "media");

    if (m.type === "img"){
      const img = document.createElement("img");
      img.src = m.src;
      img.alt = "memory photo";
      img.loading = "lazy";
      mediaWrap.appendChild(img);
    } else {
      const vid = document.createElement("video");
      vid.src = m.src;
      vid.controls = true;
      vid.muted = true;            // ✅ mute video audio
      vid.playsInline = true;      // ✅ mobile friendly
      vid.preload = "metadata";
      mediaWrap.appendChild(vid);
    }

    pol.appendChild(mediaWrap);
    grid.appendChild(pol);
  });

  card.appendChild(meta);
  card.appendChild(cap);
  card.appendChild(grid);
  return card;
}

document.addEventListener("DOMContentLoaded", () => {
  // render cards
  const list = document.getElementById("memList");
  memories.forEach((m, i) => list.appendChild(buildCard(m, i)));
// Final note
const endNote = document.createElement("div");
endNote.className = "mem-end-note";
endNote.innerHTML = `
  <p>It’s just the beginning of our forever. 💗</p>
  <p>We’ll keep adding more memories in the future… ✨</p>
`;
list.appendChild(endNote);

  // back button
  const backBtn = document.getElementById("backBtn");
  backBtn.addEventListener("click", () => {
    window.location.href = "final.html";
  });

  // music toggle (browser-safe: starts only after click)
  const music = document.getElementById("bgMusic");
  const musicBtn = document.getElementById("musicBtn");
  let playing = false;

  musicBtn.addEventListener("click", async () => {
    try{
      if (!playing){
        await music.play(); // will work because it’s user-initiated
        playing = true;
        musicBtn.textContent = "⏸ Pause song";
        musicBtn.setAttribute("aria-pressed", "true");
      } else {
        music.pause();
        playing = false;
        musicBtn.textContent = "▶ Play song";
        musicBtn.setAttribute("aria-pressed", "false");
      }
    } catch(err){
      // if any browser still blocks, we just keep the button
      playing = false;
      musicBtn.textContent = "▶ Tap to play song";
      musicBtn.setAttribute("aria-pressed", "false");
      console.log("Music play blocked:", err);
    }
  });
});