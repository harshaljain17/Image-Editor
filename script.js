let filters = {
    Brightness: { min: 0, value: 100, max: 200, unit: "%" },
    Contrast: { min: 0, value: 100, max: 200, unit: "%" },
    Saturate: { min: 0, value: 100, max: 200, unit: "%" },
    'Hue-Rotate': { min: 0, value: 0, max: 360, unit: "deg" },
    Blur: { min: 0, value: 0, max: 20, unit: "px" },
    Grayscale: { min: 0, value: 0, max: 100, unit: "%" },
    Sepia: { min: 0, value: 0, max: 100, unit: "%" },
    Opacity: { min: 0, value: 100, max: 100, unit: "%" },
    Invert: { min: 0, value: 0, max: 100, unit: "%" }
};
let defaultFilters = {
    Brightness: { min: 0, value: 100, max: 200, unit: "%" },
    Contrast: { min: 0, value: 100, max: 200, unit: "%" },
    Saturate: { min: 0, value: 100, max: 200, unit: "%" },
    'Hue-Rotate': { min: 0, value: 0, max: 360, unit: "deg" },
    Blur: { min: 0, value: 0, max: 20, unit: "px" },
    Grayscale: { min: 0, value: 0, max: 100, unit: "%" },
    Sepia: { min: 0, value: 0, max: 100, unit: "%" },
    Opacity: { min: 0, value: 100, max: 100, unit: "%" },
    Invert: { min: 0, value: 0, max: 100, unit: "%" }
};
const presets = {
    vintage: {
        Brightness: { value: 110, unit: "%" },
        Contrast: { value: 90, unit: "%" },
        Saturate: { value: 80, unit: "%" },
        'Hue-Rotate': { value: 0, unit: "deg" },
        Blur: { value: 0, unit: "px" },
        Grayscale: { value: 0, unit: "%" },
        Sepia: { value: 50, unit: "%" },
        Opacity: { value: 100, unit: "%" },
        Invert: { value: 0, unit: "%" }
    },
    noir: {
        Brightness: { value: 100, unit: "%" },
        Contrast: { value: 120, unit: "%" },
        Saturate: { value: 0, unit: "%" },
        'Hue-Rotate': { value: 0, unit: "deg" },
        Blur: { value: 0, unit: "px" },
        Grayscale: { value: 100, unit: "%" },
        Sepia: { value: 0, unit: "%" },
        Opacity: { value: 100, unit: "%" },
        Invert: { value: 0, unit: "%" }
    },
    dramatic: {
        Brightness: { value: 90, unit: "%" },
        Contrast: { value: 150, unit: "%" },
        Saturate: { value: 130, unit: "%" },
        'Hue-Rotate': { value: 0, unit: "deg" },
        Blur: { value: 0, unit: "px" },
        Grayscale: { value: 20, unit: "%" },
        Sepia: { value: 0, unit: "%" },
        Opacity: { value: 100, unit: "%" },
        Invert: { value: 0, unit: "%" }
    },
    faded: {
        Brightness: { value: 110, unit: "%" },
        Contrast: { value: 80, unit: "%" },
        Saturate: { value: 70, unit: "%" },
        'Hue-Rotate': { value: 0, unit: "deg" },
        Blur: { value: 1, unit: "px" },
        Grayscale: { value: 0, unit: "%" },
        Sepia: { value: 10, unit: "%" },
        Opacity: { value: 90, unit: "%" },
        Invert: { value: 0, unit: "%" }
    },
    cyberpunk: {
        Brightness: { value: 110, unit: "%" },
        Contrast: { value: 150, unit: "%" },
        Saturate: { value: 180, unit: "%" },
        'Hue-Rotate': { value: 320, unit: "deg" },
        Blur: { value: 0, unit: "px" },
        Grayscale: { value: 0, unit: "%" },
        Sepia: { value: 0, unit: "%" },
        Opacity: { value: 100, unit: "%" },
        Invert: { value: 0, unit: "%" }
    },
    fashion: {
        Brightness: { value: 120, unit: "%" },
        Contrast: { value: 140, unit: "%" },
        Saturate: { value: 60, unit: "%" },
        'Hue-Rotate': { value: 0, unit: "deg" },
        Blur: { value: 0, unit: "px" },
        Grayscale: { value: 0, unit: "%" },
        Sepia: { value: 10, unit: "%" },
        Opacity: { value: 100, unit: "%" },
        Invert: { value: 0, unit: "%" }
    },
    dreamy: {
        Brightness: { value: 115, unit: "%" },
        Contrast: { value: 90, unit: "%" },
        Saturate: { value: 110, unit: "%" },
        'Hue-Rotate': { value: 0, unit: "deg" },
        Blur: { value: 2, unit: "px" },
        Grayscale: { value: 0, unit: "%" },
        Sepia: { value: 0, unit: "%" },
        Opacity: { value: 95, unit: "%" },
        Invert: { value: 0, unit: "%" }
    },
    xray: {
        Brightness: { value: 100, unit: "%" },
        Contrast: { value: 100, unit: "%" },
        Saturate: { value: 0, unit: "%" },
        'Hue-Rotate': { value: 0, unit: "deg" },
        Blur: { value: 0, unit: "px" },
        Grayscale: { value: 0, unit: "%" },
        Sepia: { value: 0, unit: "%" },
        Opacity: { value: 100, unit: "%" },
        Invert: { value: 100, unit: "%" }
    },
    golden: {
        Brightness: { value: 105, unit: "%" },
        Contrast: { value: 105, unit: "%" },
        Saturate: { value: 130, unit: "%" },
        'Hue-Rotate': { value: 10, unit: "deg" },
        Blur: { value: 0, unit: "px" },
        Grayscale: { value: 0, unit: "%" },
        Sepia: { value: 25, unit: "%" },
        Opacity: { value: 100, unit: "%" },
        Invert: { value: 0, unit: "%" }
    }
};
const filtersDiv = document.querySelector('.filters');
const imageCanvas = document.querySelector('#image-canvas')
const imageInput = document.querySelector('#image-input')
const canvasCTx = imageCanvas.getContext("2d")
const resetBtn = document.querySelector('#reset-btn')
const preset = document.querySelector('.preset')
const saveBtn = document.querySelector('#saveBtn')
imageCanvas.style.display = "none"
var image = null

const createFilterUI = (name, config) => {
    const filterDiv = document.createElement('div');
    filterDiv.classList.add('filter');
    filterDiv.id = name.toLowerCase();

    const label = document.createElement('p');
    label.innerText = name;

    const input = document.createElement('input');
    input.type = 'range';
    input.min = config.min;
    input.max = config.max;
    input.value = config.value;
    input.className = 'filter-input';
    input.id = `${name.toLowerCase()}-range`;

    filterDiv.appendChild(label);
    filterDiv.appendChild(input);

    input.addEventListener("input", (event) => {
        filters[name].value = input.value
        applyFilter(filters)
    })

    return filterDiv;
};

function inputSlider(obj) {
    Object.entries(obj).forEach(([name, config]) => {
        input = document.getElementById(`${name.toLowerCase()}-range`)
        input.value = config.value
    })
}

function reset() {
    resetBtn.addEventListener("click", () => {
        applyFilter(defaultFilters)
        inputSlider(defaultFilters)
    })
}
reset()

function save() {
    saveBtn.addEventListener("click", (event) => {
        const link = document.createElement('a');
        link.download = 'edited-image.png';
        link.href = imageCanvas.toDataURL('image/png', 1.0);
        link.click();
    })
}
save()

function applyFilter(filters) {
    canvasCTx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);

    const filterString = Object.entries(filters)
        .map(([key, config]) => `${key.toLowerCase()}(${config.value}${config.unit})`)
        .join(" ");

    canvasCTx.filter = filterString;
    canvasCTx.drawImage(image, 0, 0);
}

Object.entries(filters).forEach(([name, config]) => {
    const filterElement = createFilterUI(name, config);
    filtersDiv.appendChild(filterElement);
});

imageInput.addEventListener("change", (event) => {
    const file = event.target.files[0]
    const img = new Image()
    img.src = URL.createObjectURL(file)

    document.querySelector('.placeholder').style.display = "none"
    imageCanvas.style.display = "flex"

    img.onload = () => {
        image = img
        imageCanvas.width = img.width;
        imageCanvas.height = img.height;
        canvasCTx.drawImage(img, 0, 0);
    }

    inputSlider(defaultFilters)
})

function setPreset() {
    preset.addEventListener("click", (event) => {
        const id = event.target.id
        applyFilter(presets[id])
        inputSlider(presets[id])
    })
}
setPreset()

function createPresetBtns() {
    Object.keys(presets).forEach(name => {
        const btn = document.createElement("button");
        btn.innerText = name;
        btn.id = name
        preset.appendChild(btn);
    });
}
createPresetBtns()
