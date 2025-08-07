gsap.registerPlugin(SplitText);
gsap.registerPlugin(ScrollTrigger);

gsap.to("h1", {
  scale: 1.1,
  autoAlpha: 0,
  scrollTrigger: {
    scrub: 0.5,
  },
});

const splitText = new SplitText("h1", {
  type: "words",
});

gsap.from(splitText.words, {
  duration: 1,
  y: 10,
  ease: "back.out(2.5)",
  stagger: {
    each: 0.1,
  },
  autoAlpha: 0,
});

const canvas = document.getElementById("hero");
const ctx = canvas.getContext("2d");

canvas.width = 1068;
canvas.height = 600;

const TOTAL_FRAMES = 65;

const createURL = (frame) => {
  const id = frame.toString().padStart(4, "0");
  return `https://www.apple.com/105/media/us/airpods-pro/2022/d2deeb8e-83eb-48ea-9721-f567cf0fffa8/anim/hero/medium/${id}.png`;
};

const images = Array.from({ length: TOTAL_FRAMES }, (_, index) => {
  const img = new Image();
  img.src = createURL(index);
  console.log(img.src);
  return img;
});

const airpods = {
  frame: 0,
};

// Mini animación inicial del frame antes del scroll
gsap.from(airpods, {
  frame: 10,
  duration: 0.5,
  ease: "back.out(0.5)",
  snap: "frame",
  onUpdate: render,
  onComplete: () => {
    // Animación principal con scrollTrigger
    gsap.to(airpods, {
      frame: TOTAL_FRAMES - 1,
      ease: "none",
      snap: "frame",
      scrollTrigger: {
        scrub: 0.5,
      },
      onUpdate: render,
    });
  },
});

images[0].onload = () => render();

function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(images[airpods.frame], 0, 0);
}

ScrollTrigger.create({
  start: "top -50", // Cuando el scroll baje 50px
  onUpdate: (self) => {
    if (self.direction === 1) {
      // Scrolling hacia abajo
      // Ocultar nav principal
      gsap.to("nav", {
        y: -30, // Mover hacia arriba (ocultar)
        duration: 0.3,
        ease: "power2.out",
      });

      // Mostrar background_header
      gsap.to(".background_header", {
        y: -19, // Mover desde arriba hacia su posición
        duration: 0.3,
        ease: "power2.out",
      });
    } else {
      // Scrolling hacia arriba
      // Mostrar nav principal
      gsap.to("nav", {
        y: 0, // Volver a su posición original
        duration: 0.3,
        ease: "power2.out",
      });

      // Ocultar background_header
      gsap.to(".background_header", {
        y: 0, // Volver a estar oculto arriba
        duration: 0.3,
        ease: "power2.out",
      });
    }
  },
}); /*const splitText = new SplitText(".text",{
type:"words,chars,lines"
})

gsap.from(splitText.words,{
duracion:1,
y:10, // estado inicial 
stagger: 0.1, // segundos entre animación de cada elemento
autoAlpha: 0,
filter: "blur(10px)"
})*/
