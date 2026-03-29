// safe check
const canvas = document.getElementById("particles");

if (canvas) {

  const ctx = canvas.getContext("2d");

  let particles = [];
  let animationId;

  // resize canvas
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  // create particles
  function createParticles(count = 60) {
    particles = [];

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 1,
        dx: (Math.random() - 0.5) * 1,
        dy: (Math.random() - 0.5) * 1
      });
    }
  }

  // draw particles
  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0,255,255,0.7)";
      ctx.fill();

      p.x += p.dx;
      p.y += p.dy;

      // bounce effect
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });

    animationId = requestAnimationFrame(drawParticles);
  }

  // init
  function initParticles() {
    resizeCanvas();
    createParticles();
    drawParticles();
  }

  // events
  window.addEventListener("resize", () => {
    resizeCanvas();
    createParticles(); // reset particles on resize
  });

  // start
  initParticles();
}