const filtersContainer = document.querySelector(".filters");
const imageCanvas = document.querySelector("#image-canvas");
const imgInput = document.querySelector("#image-input");
const canvasCtx = imageCanvas.getContext("2d");
const resetBtn = document.querySelector("#reset-btn");
const downloadBtn = document.querySelector("#download-btn");
const presetContainer = document.querySelector(".presets")
let file = null;
let image = null;

let filters = {
    brightness: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%",
    },
    contrast: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%",
    },
    saturation: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%",
    },
    hueRotation: {
        value: 0,
        min: 0,
        max: 360,
        unit: "deg",
    },
    blur: {
        value: 0,
        min: 0,
        max: 20,
        unit: "px",
    },
    grayScale: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%",
    },
    sepia: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%",
    },
    opacity: {
        value: 100,
        min: 0,
        max: 100,
        unit: "%",
    },
    invert: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%",
    },
};
function createFilterElement(name, unit = "%", value, min, max) {
    const div = document.createElement("div");
    div.classList.add("filter");

    const input = document.createElement("input");
    input.type = "range";
    input.min = min;
    input.max = max;
    input.value = value;
    input.id = name;

    const p = document.createElement("p");
    p.innerText = name.charAt(0).toUpperCase() + name.slice(1);

    input.addEventListener("input", (e) => {
        filters[name].value = input.value;
        applyFilter();
    });

    div.appendChild(p);
    div.appendChild(input);

    return div;
}

function createFilters() {
    filtersContainer.innerHTML = ""
    Object.keys(filters).forEach((key) => {
        const obj = filters[key];
        const newElem = createFilterElement(
            key,
            obj.unit,
            obj.value,
            obj.min,
            obj.max,
        );

        filtersContainer.appendChild(newElem);
    });
}

createFilters()

imgInput.addEventListener("change", (e) => {
    const imagePlaceHolder = document.querySelector(".placeholder");
    imagePlaceHolder.style.display = "none";
    imageCanvas.style.display = "block";
    file = e.target.files[0];

    const img = new Image();
    img.src = URL.createObjectURL(file);

    img.onload = () => {
        image = img;
        imageCanvas.width = img.width;
        imageCanvas.height = img.height;
        canvasCtx.drawImage(img, 0, 0);
    };
});

function applyFilter() {
    canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
    canvasCtx.filter = `
    brightness(${filters.brightness.value}${filters.brightness.unit})
    contrast(${filters.contrast.value}${filters.contrast.unit})
    saturate(${filters.saturation.value}${filters.saturation.unit})
    hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
    blur(${filters.blur.value}${filters.blur.unit})
    grayscale(${filters.grayScale.value}${filters.grayScale.unit})
    sepia(${filters.sepia.value}${filters.sepia.unit})
    opacity(${filters.opacity.value}${filters.opacity.unit})
    invert(${filters.invert.value}${filters.invert.unit})
    `;
    canvasCtx.drawImage(image, 0, 0);
}

resetBtn.addEventListener("click", () => {
    filters = {
        brightness: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%",
        },
        contrast: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%",
        },
        saturation: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%",
        },
        hueRotation: {
            value: 0,
            min: 0,
            max: 360,
            unit: "deg",
        },
        blur: {
            value: 0,
            min: 0,
            max: 20,
            unit: "px",
        },
        grayScale: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%",
        },
        sepia: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%",
        },
        opacity: {
            value: 100,
            min: 0,
            max: 100,
            unit: "%",
        },
        invert: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%",
        },
    };
    applyFilter();
    createFilters()
});

downloadBtn.addEventListener("click", () => {
    const link = document.createElement("a")
    link.download = "edited-image.png"
    link.href = imageCanvas.toDataURL()
    link.click()
})


const presets = {
    vintage: {
        brightness: 110,
        contrast: 90,
        saturation: 80,
        hueRotation: 0,
        blur: 0,
        grayScale: 10,
        sepia: 35,
        opacity: 100,
        invert: 0,
    },

    oldSchool: {
        brightness: 105,
        contrast: 85,
        saturation: 70,
        hueRotation: 0,
        blur: 1,
        grayScale: 20,
        sepia: 60,
        opacity: 100,
        invert: 0,
    },

    drama: {
        brightness: 95,
        contrast: 140,
        saturation: 120,
        hueRotation: 0,
        blur: 0,
        grayScale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0,
    },

    modern: {
        brightness: 105,
        contrast: 115,
        saturation: 130,
        hueRotation: 0,
        blur: 0,
        grayScale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0,
    },

    noir: {
        brightness: 90,
        contrast: 150,
        saturation: 0,
        hueRotation: 0,
        blur: 0,
        grayScale: 100,
        sepia: 0,
        opacity: 100,
        invert: 0,
    },

    soft: {
        brightness: 115,
        contrast: 85,
        saturation: 90,
        hueRotation: 0,
        blur: 2,
        grayScale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0,
    },

    cyberpunk: {
        brightness: 105,
        contrast: 130,
        saturation: 160,
        hueRotation: 25,
        blur: 0,
        grayScale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0,
    },

    // 🌅 Instagram sunset energy
    warmGlow: {
        brightness: 110,
        contrast: 100,
        saturation: 120,
        hueRotation: -5,
        blur: 0,
        grayScale: 0,
        sepia: 15,
        opacity: 100,
        invert: 0,
    },

    // ❄️ Cold, minimal, techy
    coolTone: {
        brightness: 100,
        contrast: 110,
        saturation: 90,
        hueRotation: 15,
        blur: 0,
        grayScale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0,
    },

    // 📸 Washed-out film camera look
    fadedFilm: {
        brightness: 115,
        contrast: 80,
        saturation: 75,
        hueRotation: 0,
        blur: 1,
        grayScale: 5,
        sepia: 20,
        opacity: 100,
        invert: 0,
    },

    // 🎮 High-energy, punchy colors
    pop: {
        brightness: 105,
        contrast: 145,
        saturation: 170,
        hueRotation: 0,
        blur: 0,
        grayScale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0,
    },

    // 🌫️ Moody + subtle haze
    cinematic: {
        brightness: 95,
        contrast: 125,
        saturation: 95,
        hueRotation: -5,
        blur: 1,
        grayScale: 0,
        sepia: 5,
        opacity: 100,
        invert: 0,
    },

    // 📰 Newspaper vibes
    retroBW: {
        brightness: 100,
        contrast: 130,
        saturation: 0,
        hueRotation: 0,
        blur: 0,
        grayScale: 90,
        sepia: 10,
        opacity: 100,
        invert: 0,
    },

    // 🧪 Experimental / glitch-lite
    glitchy: {
        brightness: 100,
        contrast: 120,
        saturation: 140,
        hueRotation: 90,
        blur: 0,
        grayScale: 0,
        sepia: 0,
        opacity: 95,
        invert: 10,
    },
};

Object.keys(presets).forEach(presetName => {
    const presetBtn = document.createElement("button")
    presetBtn.classList.add("btn", "preset-btn")
    presetBtn.innerText = presetName
    presetContainer.appendChild(presetBtn)

    presetBtn.addEventListener('click', () => {
        const preset = presets[presetName]

        Object.keys(preset).forEach(filterName => {
            filters[filterName].value = preset[filterName]
        })

        applyFilter()

        createFilters()
    })
})