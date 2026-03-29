function scrollToMain() {
  // hide hero
  document.getElementById("heroSection").style.display = "none";

  // show main content
  document.getElementById("mainContent").style.display = "block";

  // open dashboard tab
  openTab(null, "dashboard");
}
/*SIDEBAR TOGGLE*/
function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  const overlay = document.querySelector(".overlay");
  const btn = document.querySelector(".menu-btn");

  sidebar.classList.toggle("active");
  overlay.classList.toggle("active");

  btn.textContent = sidebar.classList.contains("active") ? "✖" : "☰";
}


/*TAB SWITCHING (CLEAN)*/
function openTab(event, tabId) {
  const tabs = document.querySelectorAll(".tab");
  const items = document.querySelectorAll(".sidebar li");

  // hide all tabs
  tabs.forEach(tab => tab.classList.remove("active"));

  // remove active highlight
  items.forEach(item => item.classList.remove("active"));

  // show selected tab
  document.getElementById(tabId).classList.add("active");

  // highlight clicked item
  if (event) {
    event.currentTarget.classList.add("active");
  }

  // restart typing when dashboard
  if (tabId === "dashboard") {
    document.getElementById("typing").textContent = "";
    index = 0;
    typeEffect();
  }
}


/*TYPING EFFECT */
const text = `const developer = {
                  name: "Lakshmi Prasanna",
                  role: "Frontend Developer",
                 passion: "Building modern UI 
                          Applications"
                    };`;

let index = 0;

function typeEffect() {
  if (index < text.length) {
    document.getElementById("typing").textContent += text.charAt(index);
    index++;
    setTimeout(typeEffect, 30);
  }
}


/* PARTICLES (AI NETWORK)*/
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();

let nodes = [];
let hue = 200;

class Node {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 1;
    this.speedX = Math.random() * 0.6 - 0.3;
    this.speedY = Math.random() * 0.6 - 0.3;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x <= 0 || this.x >= canvas.width) this.speedX *= -1;
    if (this.y <= 0 || this.y >= canvas.height) this.speedY *= -1;
  }

  draw() {
    ctx.beginPath();
    ctx.fillStyle = `hsl(${hue}, 100%, 70%)`;
    ctx.shadowBlur = 10;
    ctx.shadowColor = `hsl(${hue}, 100%, 70%)`;
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  nodes = [];
  for (let i = 0; i < 80; i++) {
    nodes.push(new Node());
  }
}

function connectNodes() {
  for (let a = 0; a < nodes.length; a++) {
    for (let b = a; b < nodes.length; b++) {
      let dx = nodes[a].x - nodes[b].x;
      let dy = nodes[a].y - nodes[b].y;
      let dist = dx * dx + dy * dy;

      if (dist < 10000) {
        ctx.strokeStyle = `hsla(${hue},100%,70%,0.15)`;
        ctx.beginPath();
        ctx.moveTo(nodes[a].x, nodes[a].y);
        ctx.lineTo(nodes[b].x, nodes[b].y);
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  nodes.forEach(n => {
    n.update();
    n.draw();
  });

  connectNodes();
  hue += 0.3;

  requestAnimationFrame(animateParticles);
}

window.addEventListener("resize", () => {
  resizeCanvas();
  initParticles();
});


/*PAGE LOAD*/
window.onload = () => {
  openTab(null, "dashboard");
  typeEffect();
  initParticles();
  animateParticles();
};

document.querySelectorAll(".social-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    console.log("Opening:", btn.textContent);
  });
});
 function handleResume() {
    // Open resume
    window.open("https://docs.google.com/document/d/1C0SB5HGxQ8KMDQVZJhHXsG6vpOhVt8Eo/edit?usp=sharing&ouid=105738738830813781563&rtpof=true&sd=true");

    // Download resume
    const link = document.createElement("a");
    link.href = "https://docs.google.com/document/d/1C0SB5HGxQ8KMDQVZJhHXsG6vpOhVt8Eo/edit?usp=sharing&ouid=105738738830813781563&rtpof=true&sd=true";
    link.download = "https://docs.google.com/document/d/1C0SB5HGxQ8KMDQVZJhHXsG6vpOhVt8Eo/edit?usp=sharing&ouid=105738738830813781563&rtpof=true&sd=true";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

 