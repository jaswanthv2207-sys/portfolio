const words = [
  "AI Enthusiast",
  "System Builder",
  "Software Developer",
  "Aspiring AI Engineer",
  "Problem Solver",
  "Continuous Learner",
];

let index = 0;

const typing = document.getElementById("typing");

typing.innerText = words[0];

setInterval(() => {
  index++;

  if (index >= words.length) {
    index = 0;
  }

  typing.innerText = words[index];
}, 2000);
particlesJS("particles-js", {
  particles: {
    number: {
      value: 50,
    },

    color: {
      value: "#00e5ff",
    },

    shape: {
      type: "circle",
    },

    opacity: {
      value: 0.2,
    },

    size: {
      value: 3,
    },

    move: {
      speed: 1,
    },

    line_linked: {
      enable: true,

      distance: 150,

      color: "#00e5ff",

      opacity: 0.3,
    },
  },
});
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");

  if (window.scrollY > 50) {
    navbar.style.padding = "12px 30px";
  } else {
    navbar.style.padding = "18px 40px";
  }
});
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.clientHeight;

    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});
const counters = document.querySelectorAll(".counter");

const startCounters = () => {
  counters.forEach((counter) => {
    const target = +counter.getAttribute("data-target");
    let count = 0;

    const updateCounter = () => {
      const increment = target / 100;

      if (count < target) {
        count += increment;
        counter.innerText = Math.ceil(count);

        setTimeout(updateCounter, 20);
      } else {
        counter.innerText = target + "+";
      }
    };

    updateCounter();
  });
};

const statsSection = document.querySelector("#contact");

let counterStarted = false;

window.addEventListener("scroll", () => {
  if (
    !counterStarted &&
    window.scrollY + window.innerHeight > statsSection.offsetTop
  ) {
    startCounters();
    counterStarted = true;
  }
});
window.addEventListener("scroll", () => {
  const scrollTop = document.documentElement.scrollTop;

  const scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const scrollPercent = (scrollTop / scrollHeight) * 100;

  document.getElementById("progress-bar").style.width = scrollPercent + "%";
});
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});

topBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,

    behavior: "smooth",
  });
});
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").style.display = "none";
  }, 2000);
});
document.getElementById("footer-year").textContent =
  `© ${new Date().getFullYear()} JASWANTH.OS`;
