document.addEventListener("DOMContentLoaded", () => {
  const album = document.getElementById("album");

  const images = [
    "adventure-in-visby.jpg",
    "after-a-lecture-in-norrkoping.jpg",
    "august-stringberg-museum.jpg",
    "bicycle-vacation-through-sweden.jpg",
    "budapest-observation-tower.jpg",
    "building-at-gotland.jpg",
    "camping-close-to-visingso.jpg",
    "celebrating-midsummer-in-gryt.jpg",
    "curly-hair.jpg",
    "feeding-my-bird.jpg",
    "feeding-the-hungry-animals.jpg",
    "from-liseberg.jpg",
    "hiking-in-ekero.jpg",
    "kayak-ride-in-gryt.jpg",
    "outside-my-first-non-student-apartment.jpg",
    "random-door-in-india.jpg",
    "snowy-university-campus.jpg",
    "szimpla-kert-in-budapest.jpg",
    "trying-whiskey-in-edinburgh.jpg",
    "using-my-first-film-camera.jpg",
    "artsy-photograph-in-ryd.jpg",
    "beer-yoga-in-skeda-udde.jpg",
    "birdies-exploring.jpg",
    "champaign-tasting.jpg",
    "christmas-in-ryd.jpg",
    "early-interaction-with-boye.jpg",
    "fast-food-comparison.jpg",
    "fika-concert-ostergotland-county.jpg",
    "funky-piano-grooves.jpg",
    "late-night-adventures.jpg",
    "liseberg.jpg",
    "mewing-and-mogging.jpg",
    "moving-from-ryd.jpg",
    "post-birthday-party.jpg",
    "sauna-hotel-gastis-2.jpg",
    "sauna-hotel-gastis.jpg",
    "summer-hangout-in-smaland.jpg",
    "summer-vacation-with-friends.jpg",
    "varldens-bar-norrkoping.jpg",
    "animal-hangout.jpg",
    "beer-yoga-in-skeda-udde-2.jpg",
    "bowling.jpg",
    "dykallan.jpg",
    "film-photography-improvising.jpg",
    "first-night-in-new-apartment.jpg",
    "green-on-green-on-green.jpg",
    "gryt-skargard.jpg",
    "halloween-prep.jpg",
    "kerala-resort-2.jpg",
    "kerala-resort.jpg",
    "reception-period-feelz.jpg",
    "red-room.jpg",
    "studenthuset.jpg",
    "summer-night-agatan.jpg",
    "summer-party.jpg",
    "szimpla-kert-2.jpg",
    "adventure-time.jpg",
    "bob-hund-tyrolen.jpg",
    "budapest-tower.jpg",
    "drunk-meter-going-off.jpg",
    "gastis-hotel-art.jpg",
    "just-wrapping-up.jpg",
    "krune-tyrolen.jpg",
    "lenin-heads.jpg",
    "long-lost-twin.jpg",
    "me-playing-piano.jpg",
    "nostalgia.jpg",
    "picture-worth-a-thousand-words.jpg",
    "pottery-in-kerala-2.jpg",
    "pottery-in-kerala.jpg",
    "resting-in-spinkarp.jpg",
    "room-at-gastis-hotel.jpg",
    "scotland-architecture.jpg",
    "tavros-gambit.jpg",
    "tyrolen-shenanigans.jpg",
    "what-a-snack.jpg",
    "airport-origami.jpg",
    "alex-och-sigge.jpg",
    "apperently-illegal.jpg",
    "bread.jpg",
    "cafe-closed-at-valentines.jpg",
    "camping-pancakes.jpg",
    "catching-them-bugs.jpg",
    "cute-bean-bag.jpg",
    "fika.jpg",
    "film-photography-in-norrkoping.jpg",
    "gastis-museum.jpg",
    "hotel-gastis-entrance.jpg",
    "how-you-shop-in-ljungsbro.jpg",
    "late-night-hacking-ft-boye.jpg",
    "old-dog.jpg",
    "philosophizing-at-pitchers.jpg",
    "phsycology-party.jpg",
    "roleplaying-being-rich.jpg",
    "something-is-not-right.jpg",
    "appellunden.jpg",
    "beer-run.jpg",
    "boule-judge.jpg",
    "budapest-tower-2.jpg",
    "clean-shaved.jpg",
    "cozy-timez.jpg",
    "doomscroll-and-chill-2.jpg",
    "doom-scrolling-and-chill.jpg",
    "getting-pretty.jpg",
    "going-all-in.jpg",
    "his-name-is-bella-hadid.jpg",
    "india-boat-trip.jpg",
    "india-cocoanut.jpg",
    "matching-twins.jpg",
    "mischievous.jpg",
    "playing-the-trumpet.jpg",
    "ri-hly-sweet.jpg",
    "spot-the-difference.jpg",
    "swedish-midsommar.jpg",
    "voi-advertisement.jpg",
    "beer-yoga-2.jpg",
    "bing-bong-ping-pong.jpg",
    "binoculars-things.jpg",
    "birthday-party.jpg",
    "boye-2.jpg",
    "boye.jpg",
    "cat-is-naked.jpg",
    "color-matching-is-crazy.jpg",
    "first-day-in-apartment-sequal.jpg",
    "first-tattoo.jpg",
    "funny-timez.jpg",
    "going-to-tibet.jpg",
    "have-a-seat.jpg",
    "horse-zero.jpg",
    "hurt-but-happy.jpg",
    "late-night-fika.jpg",
    "late-night-fun.jpg",
    "liseberg-2.jpg",
    "liseberg-3.jpg",
    "midnight-minecraft.jpg",
    "new-bicycle.jpg",
    "philosophizing.jpg",
    "pre-reception-period.jpg",
    "pre-sara-parkman-concert.jpg",
    "second-hand-shopping.jpg",
    "summer-hangout.jpg",
  ];

  const overlay = document.getElementById("lightbox-overlay");
  const overlayImage = document.getElementById("lightbox-image");
  const overlayCaption = document.getElementById("lightbox-caption");

  images.forEach(filename => {
    const wrapper = document.createElement("div");
    wrapper.className = "album-item";

    const img = document.createElement("img");
    img.src = `./album/thumbs/${filename}`;
    img.loading = "lazy";
    img.alt = "";

    const captionText = filename
      .replace(/\.[^/.]+$/, "")
      .replace(/-/g, " ");

    // the grid shows downscaled thumbnails; the lightbox loads the full-size file
    wrapper.addEventListener("click", () => {
      overlayImage.src = `./album/${filename}`;
      overlayCaption.textContent = captionText;
      overlay.style.display = "flex";
    });

    wrapper.appendChild(img);
    album.appendChild(wrapper);
  });

  overlay.addEventListener("click", e => {
    if (e.target === overlay) {
      overlay.style.display = "none";
      overlayImage.src = "";
      overlayCaption.textContent = "";
    }
  });
});
