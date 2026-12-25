import AudioMotionAnalyzer from
    'https://cdn.jsdelivr.net/npm/audiomotion-analyzer@4/+esm';

const charge = document.getElementById("charge-screen");
const audio = document.querySelector('#audio');
const diskIcon = document.querySelector('#disk-icon');

const bands = [
    {
        name: 'Kali Uchis',
        image: 'assets/kali.jpg',
        songs: ["music/NA - Kali Uchis - Moonlight (Lyrics).opus"]
    },
  { name: 'Doja Cat', image: 'assets/doja.jpg', songs: ["music/NA - Doja Cat - Love To Dream (Lyrics).opus"] },
  { name: 'Beatles', image: 'assets/b.jpg', songs: ["music/The Beatles - Something (Remastered 2009).opus"] },
  { name: 'Joji', image: 'assets/slow.jpg', songs: ["music/Joji - SLOW DANCING IN THE DARK.opus"] },
  { name: 'Danny Ocean', image: 'assets/vol.jpg', songs: ["music/NA - Danny Ocean - Volare (Letra⧸Lyrics).opus"] },
  { name: 'Sir Close', image: 'assets/sir.jpg', songs: ["music/NA - Sir Chloe - Too Close.opus"] },
  { name: 'Will Pequin', image: 'assets/chall.jpg', songs: ["music/NA - Will Paquin - Chandelier (Official Audio).opus"] },
  { name: 'Romeo Santos', image: 'assets/dardos.jpg', songs: ["music/NA - Romeo Santos, Prince Royce - Dardos (Official Lyric Video).opus"] },
    
];


function randomIndex(list) {
    return Math.floor(Math.random() * list.length);
}

let currentBand = randomIndex(bands);
let currentSong = randomIndex(bands[currentBand].songs);

const analyzer = new AudioMotionAnalyzer(document.querySelector('#visualizer'), {
    source: audio,
    radial: true,
    radius: 0.45,
    spinSpeed: 0,
    mode: 3,
    barSpace: 0.3,
    fftSize: 8192,
    minFreq: 30,
    maxFreq: 16000,
    frequencyScale: 'log',
    gradient: 'steelblue',
    smoothing: 0.72,
    showPeaks: true,
    showScaleX: false,
    showScaleY: false,
    overlay: true,
    showBgColor: false
});
analyzer.registerGradient('princesa', {
    bgColor: '#000',
    colorStops: ['#ff8cc6', '#b388ff', '#7ec8ff', '#ffd86b']
});

analyzer.gradient = 'princesa';

async function play() {
    if (!audio.getAttribute('src')) return;

    if (analyzer.audioCtx.state === 'suspended') {
        analyzer.audioCtx.resume();
    }

    try {
        await audio.play();
    } catch (error) {
        console.warn('No se pudo reproducir:', error.message);
    }
}

function updateDisk() {
    diskIcon.src = bands[currentBand].image;
    diskIcon.alt = bands[currentBand].name;
}

function loadSong() {
    const song = bands[currentBand].songs[currentSong];

    if (song) {
        audio.src = song;
        play();
    } else {
        
        audio.pause();
        audio.removeAttribute('src');
        audio.load();
    }
}

function changeBand(step) {
    currentBand = (currentBand + step + bands.length) % bands.length;
    currentSong = randomIndex(bands[currentBand].songs);

    updateDisk();
    loadSong();
}

document.querySelector('#prev-band').addEventListener('click', () => changeBand(-1));
document.querySelector('#next-band').addEventListener('click', () => changeBand(1));

document.querySelector('#open-btn').addEventListener('click', () => {
    charge.classList.toggle('hidden')
});


audio.addEventListener('ended', () => {
    currentSong = (currentSong + 1) % bands[currentBand].songs.length;
    loadSong();
});


document.addEventListener('pointerdown', play, { once: true });


updateDisk();
loadSong();

document.addEventListener("DOMContentLoaded", function () {
    const snowContainer = document.querySelector(".snow-container");

    const particlesPerThousandPixels = 0.1;
    const fallSpeed = 1.25;
    const pauseWhenNotActive = true;
    const maxSnowflakes = 200;
    const snowflakes = [];

    let snowflakeInterval;
    let isTabActive = true;

    function resetSnowflake(snowflake) {
        const size = Math.random() * 5 + 1;
        const viewportWidth = window.innerWidth - size; 
        const viewportHeight = window.innerHeight;

        snowflake.style.width = `${size}px`;
        snowflake.style.height = `${size}px`;
        snowflake.style.left = `${Math.random() * viewportWidth}px`;
        snowflake.style.top = `-${size}px`;

        const animationDuration = (Math.random() * 3 + 2) / fallSpeed;
        snowflake.style.animationDuration = `${animationDuration}s`;
        snowflake.style.animationTimingFunction = "linear";
        snowflake.style.animationName =
            Math.random() < 0.5 ? "fall" : "diagonal-fall";

        setTimeout(() => {
            if (parseInt(snowflake.style.top, 10) < viewportHeight) {
                resetSnowflake(snowflake);
            } else {
                snowflake.remove(); 
            }
        }, animationDuration * 1000);
    }

    function createSnowflake() {
        if (snowflakes.length < maxSnowflakes) {
            const snowflake = document.createElement("div");
            snowflake.classList.add("snowflake");
            snowflakes.push(snowflake);
            snowContainer.appendChild(snowflake);
            resetSnowflake(snowflake);
        }
    }

    function generateSnowflakes() {
        const numberOfParticles =
            Math.ceil((window.innerWidth * window.innerHeight) / 1000) *
            particlesPerThousandPixels;
        const interval = 5000 / numberOfParticles;

        clearInterval(snowflakeInterval);
        snowflakeInterval = setInterval(() => {
            if (isTabActive && snowflakes.length < maxSnowflakes) {
                requestAnimationFrame(createSnowflake);
            }
        }, interval);
    }

    function handleVisibilityChange() {
        if (!pauseWhenNotActive) return;

        isTabActive = !document.hidden;
        if (isTabActive) {
            generateSnowflakes();
        } else {
            clearInterval(snowflakeInterval);
        }
    }

    generateSnowflakes();

    window.addEventListener("resize", () => {
        clearInterval(snowflakeInterval);
        setTimeout(generateSnowflakes, 1000);
    });

    document.addEventListener("visibilitychange", handleVisibilityChange);
});
