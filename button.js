
const YesButton = document.getElementById("yesButton");
const NoButton = document.getElementById("noButton");

let noAttempts = 0;
let isAnimating = false;

const noCaptions = [
    "Are you sure? ",
    "I think you made a mistake!",
    "Wait... think about it!",
    "Last chance! "
];


function AnimateFireWorks() {

    const duration = 3000;
    const end = Date.now() + duration;

    const canvas = document.createElement("canvas");

    canvas.style.position = "fixed";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "9999";

    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);

    const particles = [];

    const colours = [
        "#8F123D",
        "#FFB4C8",
        "#FFFFFF",
        "#FFD700"
    ];

    function createFirework() {

        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height * 0.6;

        const colour = colours[
            Math.floor(Math.random() * colours.length)
        ];

        for (let i = 0; i < 50; i++) {

            const angle = (Math.PI * 2 * i) / 50;
            const speed = Math.random() * 4 + 2;

            particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                alpha: 1,
                colour: colour
            });
        }
    }

    const interval = setInterval(createFirework, 400);

    function animate() {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = particles.length - 1; i >= 0; i--) {

            const particle = particles[i];

            particle.x += particle.vx;
            particle.y += particle.vy;

            particle.vy += 0.04;
            particle.alpha -= 0.012;

            ctx.globalAlpha = Math.max(particle.alpha, 0);
            ctx.fillStyle = particle.colour;

            ctx.beginPath();

            ctx.arc(
                particle.x,
                particle.y,
                3,
                0,
                Math.PI * 2
            );

            ctx.fill();

            if (particle.alpha <= 0) {
                particles.splice(i, 1);
            }
        }

        ctx.globalAlpha = 1;

        if (Date.now() < end) {

            requestAnimationFrame(animate);

        } else {

            clearInterval(interval);

            window.removeEventListener("resize", resizeCanvas);

            canvas.remove();
        }
    }

    createFirework();

    animate();
}


function MoveNoButton() {

    if (!NoButton || isAnimating) return;

    isAnimating = true;

    NoButton.textContent = noCaptions[noAttempts % noCaptions.length];

    NoButton.style.position = "fixed";
    NoButton.style.width = "min(250px, calc(100vw - 32px))";
    NoButton.style.maxWidth = "calc(100vw - 32px)";
    NoButton.style.zIndex = "10000";

    requestAnimationFrame(function() {

        const rect = NoButton.getBoundingClientRect();

        const margin = 16;

        const maxX = Math.max(
            margin,
            window.innerWidth - rect.width - margin
        );

        const maxY = Math.max(
            margin,
            window.innerHeight - rect.height - margin
        );

        let newX;
        let newY;

        switch (noAttempts % 4) {

            case 0:
                // Move to the top
                newX = (window.innerWidth - rect.width) / 2;
                newY = margin;
                break;

            case 1:
                // Move to the bottom
                newX = (window.innerWidth - rect.width) / 2;
                newY = maxY;
                break;

            case 2:
                // Move to the left
                newX = margin;
                newY = (window.innerHeight - rect.height) / 2;
                break;

            case 3:
                // Move to the right
                newX = maxX;
                newY = (window.innerHeight - rect.height) / 2;
                break;
        }

        NoButton.style.left = Math.max(margin, Math.min(newX, maxX)) + "px";
        NoButton.style.top = Math.max(margin, Math.min(newY, maxY)) + "px";

        noAttempts++;

        isAnimating = false;
    });
}


// NO BUTTON

if (NoButton) {

    NoButton.addEventListener("click", function(event) {

        event.preventDefault();

        MoveNoButton();

    });

}


// YES BUTTON

if (YesButton) {

    YesButton.addEventListener("click", function() {

        if (YesButton.disabled) return;

        YesButton.disabled = true;

        if (NoButton) {
            NoButton.disabled = true;
        }

        AnimateFireWorks();

        setTimeout(function() {

            window.location.href = "province.html";

        }, 3000);

    });

}
