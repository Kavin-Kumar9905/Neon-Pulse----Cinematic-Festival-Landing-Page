document.addEventListener("DOMContentLoaded", () => {

  /* ==========================
     HERO CINEMATIC REVEAL
  ========================== */

  const heroReveals =
    document.querySelectorAll(".hero .reveal");

  heroReveals.forEach((element, index) => {

    setTimeout(() => {

      element.animate(
        [
          {
            transform: "translateY(120%)"
          },
          {
            transform: "translateY(0%)"
          }
        ],
        {
          duration: 1200,
          easing:
            "cubic-bezier(0.22,1,0.36,1)",
          fill: "forwards"
        }
      );

    }, index * 350);

  });

  /* ==========================
     STAGGERED EXPERIENCE CARDS
  ========================== */

  const cards =
    document.querySelectorAll(".stagger-card");

  const cardObserver =
    new IntersectionObserver(
      (entries) => {

        entries.forEach(entry => {

          if (!entry.isIntersecting) return;

          const allCards =
            [...cards];

          allCards.forEach((card, index) => {

            setTimeout(() => {

              card.animate(
                [
                  {
                    opacity: 0,
                    transform:
                      "translateY(100px) scale(.8)"
                  },

                  {
                    opacity: 1,
                    transform:
                      "translateY(-15px) scale(1.05)"
                  },

                  {
                    opacity: 1,
                    transform:
                      "translateY(0) scale(1)"
                  }

                ],
                {
                  duration: 900,

                  easing:
                  "cubic-bezier(0.175,0.885,0.32,1.275)",

                  fill: "forwards"
                }
              );

            }, index * 180);

          });

          cardObserver.disconnect();

        });

      },
      {
        threshold: .25
      }
    );

  if(cards.length){
    cardObserver.observe(cards[0]);
  }

  /* ==========================
     ARTIST NAME REVEALS
  ========================== */

  const artistNames =
    document.querySelectorAll(".artist-name");

  const artistObserver =
    new IntersectionObserver(
      (entries) => {

        entries.forEach(entry => {

          if(!entry.isIntersecting) return;

          entry.target.animate(
            [
              {
                transform:
                  "translateY(120%)"
              },
              {
                transform:
                  "translateY(0)"
              }
            ],
            {
              duration: 1200,

              easing:
                "cubic-bezier(0.22,1,0.36,1)",

              fill:"forwards"
            }
          );

          artistObserver.unobserve(
            entry.target
          );

        });

      },
      {
        threshold:.35
      }
    );

  artistNames.forEach(name => {
    artistObserver.observe(name);
  });

  /* ==========================
     TIMELINE REVEAL
  ========================== */

  const days =
    document.querySelectorAll(".timeline-day");

  const dayObserver =
    new IntersectionObserver(
      (entries) => {

        entries.forEach(entry => {

          if(!entry.isIntersecting) return;

          const index =
            [...days].indexOf(
              entry.target
            );

          setTimeout(() => {

            entry.target.animate(
              [
                {
                  opacity:0,
                  transform:
                  "translateX(-120px)"
                },

                {
                  opacity:1,
                  transform:
                  "translateX(20px)"
                },

                {
                  opacity:1,
                  transform:
                  "translateX(0)"
                }
              ],
              {
                duration:900,

                easing:
                "cubic-bezier(0.175,0.885,0.32,1.275)",

                fill:"forwards"
              }
            );

          }, index * 180);

          dayObserver.unobserve(
            entry.target
          );

        });

      },
      {
        threshold:.25
      }
    );

  days.forEach(day => {
    dayObserver.observe(day);
  });

  /* ==========================
     SECTION TEXT REVEALS
  ========================== */

  const revealGroups =
    document.querySelectorAll(
      ".reveal-group"
    );

  const textObserver =
    new IntersectionObserver(
      (entries) => {

        entries.forEach(entry => {

          if(!entry.isIntersecting) return;

          entry.target.animate(
            [
              {
                opacity:0,
                transform:
                  "translateY(50px)"
              },
              {
                opacity:1,
                transform:
                  "translateY(0)"
              }
            ],
            {
              duration:900,
              easing:"ease-out",
              fill:"forwards"
            }
          );

          textObserver.unobserve(
            entry.target
          );

        });

      },
      {
        threshold:.25
      }
    );

  revealGroups.forEach(item => {

    item.style.opacity = "0";

    textObserver.observe(item);

  });

});

/* ==========================
   FLOATING BLOBS
========================== */

const blob1 =
  document.querySelector(".blob-1");

const blob2 =
  document.querySelector(".blob-2");

const blob3 =
  document.querySelector(".blob-3");

let mouseX = 0;
let mouseY = 0;

window.addEventListener(
  "mousemove",
  e => {

    mouseX =
      (e.clientX /
      window.innerWidth) - .5;

    mouseY =
      (e.clientY /
      window.innerHeight) - .5;

  }
);

let time = 0;

function animateBlobs(){

  time += 0.01;

  if(blob1){

    blob1.style.transform =
      `
      translate(
        ${Math.sin(time)*30 + mouseX*50}px,
        ${Math.cos(time)*30 + mouseY*50}px
      )
      `;
  }

  if(blob2){

    blob2.style.transform =
      `
      translate(
        ${Math.cos(time*.8)*40 - mouseX*70}px,
        ${Math.sin(time*.8)*40 - mouseY*70}px
      )
      `;
  }

  if(blob3){

    blob3.style.transform =
      `
      translate(
        ${Math.sin(time*.6)*50 + mouseX*80}px,
        ${Math.cos(time*.6)*50 + mouseY*80}px
      )
      `;
  }

  requestAnimationFrame(
    animateBlobs
  );

}

animateBlobs();

/* ==========================
   PARALLAX HERO
========================== */

const hero =
  document.querySelector(".hero");

window.addEventListener(
  "scroll",
  () => {

    const scrolled =
      window.scrollY;

    if(hero){

      hero.style.transform =
        `translateY(${scrolled * 0.15}px)`;

    }

  }
);