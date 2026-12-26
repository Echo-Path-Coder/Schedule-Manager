function generateStars() {

    const starContainer = document.getElementById("stars");

    // Clear existing stars
    starContainer.innerHTML = "";

    // Calculate star count based on screen size
    const screenArea = window.innerWidth * window.innerHeight;
    const starCount = Math.min(150, Math.max(45, Math.floor(screenArea / 10000)));

    for (let i = 0; i < starCount; i++) {

        // Create star element
        let star = document.createElement("span");
        star.classList.add("star");

        // Random position
        let x = Math.random() * 100;
        let y = Math.random() * 200;

        // Random size
        let size = Math.random() * 4 + 1;

        // Random brightness
        let brightness = Math.random() * 0.8 + 0.4;

        // Random animation duration
        let duration = Math.random() * 4 + 2;

        // Random animation delay
        let delay = Math.random() * -6;

        // Apply properties
        star.style.left = `${x}%`;
        star.style.top = `${y}%`;

        star.style.width = `${size}px`;
        star.style.height = `${size}px`;

        star.style.opacity = brightness;

        star.style.setProperty("--twinkle-duration", `${duration}s`);
        star.style.setProperty("--twinkle-delay", `${delay}s`);

        // Add star to container
        starContainer.appendChild(star);
    }
}

// Generate stars when the page loads
generateStars();



function generateMeteor() {
    const container = document.getElementById("meteors");
    const meteor = document.createElement("span");
    meteor.className = "meteor";

    const rand = (min, max) => Math.random() * (max - min) + min;

    // 0° = right, 90° = straight down, 180° = left. Always falls downward.
    const goingRight = Math.random() > 0.5;
    const angle = goingRight ? rand(20, 70) : rand(110, 160);
    const rad = angle * Math.PI / 180;
    const distance = rand(350, 600);

    // start away from the edge it's flying toward, so it stays on screen longer
    meteor.style.left = `${goingRight ? rand(0, 70) : rand(30, 100)}%`;
    meteor.style.top = `${rand(0, 50)}%`;
    meteor.style.width = `${rand(80, 200)}px`;

    meteor.style.setProperty("--meteor-angle", `${angle}deg`);
    meteor.style.setProperty("--meteor-duration", `${rand(1, 2.5)}s`);
    meteor.style.setProperty("--meteor-distance-x", `${Math.cos(rad) * distance}px`);
    meteor.style.setProperty("--meteor-distance-y", `${Math.sin(rad) * distance}px`);

    container.appendChild(meteor);
    meteor.addEventListener("animationend", () => meteor.remove());
}

function scheduleMeteor() {

    let delay = Math.random() * 10000 ;

    setTimeout(() => {

        generateMeteor();

        scheduleMeteor();

    }, delay);
}

scheduleMeteor();