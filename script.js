gsap.registerPlugin(SplitText, ScrollTrigger);

function split(el) {
    return new SplitText(el, { type: "lines, chars" });
}

function scrambleChar(char, delay = 0) {
    if (!char.dataset.orig) {
        char.dataset.orig = char.textContent;
    }

    gsap.fromTo(char, { color: "#fff" }, {
        color: gsap.utils.random([
            "#85AF00",
            "#FFCC00",
            "#FB9CFD",
            "#A19BFF",
            "#FF4C00"
        ]),
        ease: "power3.out",
        duration: 0.3,
        delay: delay,
        repeat: 1,
        yoyo: true,
        overwrite: "auto",

        onStart: () => {
            const randomNum = gsap.utils.random(["0", "1"]);
            const randomNumThree = gsap.utils.random(["0", "1", "2"]);

            if (randomNum == 1) {
                char.textContent = gsap.utils.random([
                    "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m",
                    "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
                    "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M",
                    "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z",
                    "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
                    "<", ">", "%", "&", "@", "!", "#", "$", "^", "*", "(", ")", "-",
                    "_", "+", "=", "{", "}", "[", "]", "|", "\\", ":", ";", "\"",
                    "?", "/", "~", "`"
                ]);
            }

            if (randomNumThree == 1) {
                const detail = document.createElement("span");
                detail.classList.add("detail-size");
                detail.textContent = `\u25B3x = ${char.clientWidth}px`;
                char.appendChild(detail);
            }

            if (randomNumThree == 1) {
                char.style.border = `1px solid ${gsap.utils.random(["#85AF00", "#FFCC00", "#FB9CFD", "#A19BFF", "#FF4C00"])}`;
            }
        },

        onComplete: () => {
            char.textContent = char.dataset.orig;
            char.style.border = "none";
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const title = document.querySelector(".title");
    const links = document.querySelector(".links");
    const logo = document.querySelector(".logo");
    requestAnimationFrame(() => {
        title.classList.add("is-loaded");
        links.classList.add("is-loaded");
        logo.classList.add("is-loaded");
    });

    const texts = gsap.utils.toArray("h1, .links a");

    texts.forEach((txt) => {
        const lineArray = split(txt);

        lineArray.lines.forEach((line) => {
            line.addEventListener("mouseenter", () => {
                const charsInLine = lineArray.chars.filter((char) => line.contains(char));
                const totalChars = charsInLine.length;
                const middleIndex = (totalChars - 1) / 2;

                charsInLine.forEach((char, index) => {
                    const distanceFromCenter = Math.abs(index - middleIndex);
                    scrambleChar(char, distanceFromCenter * 0.03);
                });
            });
        });
    });
});