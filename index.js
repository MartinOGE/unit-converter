const containerEl = document.getElementById("container-el")
const inputEl = document.getElementById("input-el")
let input = localStorage.getItem("input")
if (!input) {
    input = 20
    localStorage.setItem("input", inputEl.value)
}
inputEl.value = input
inputEl.addEventListener("input", function() {
    localStorage.setItem("input", inputEl.value)
})

const convertBtn = document.getElementById("convert-btn")
convertBtn.addEventListener("click", function() {
    let inputValue = Number(inputEl.value)
    if (isNaN(inputValue)) {
        containerEl.innerHTML = `<p class="error-p">Enter a valid number.</p>`
    } else {
        renderConversions(inputValue)
    }
})
let theme = localStorage.getItem("theme")
if (!theme || theme != "dark") {
    theme = "light"
    localStorage.setItem("theme", theme)
}
const themeBtn = document.getElementById("theme-btn")
if (theme === "light") {
    themeBtn.innerText = "☀️"
    containerEl.classList.remove("dark")
    containerEl.classList.add("light")
} else {
    themeBtn.innerText = "🌙"
    containerEl.classList.add("dark")
    containerEl.classList.remove("light")
}
themeBtn.addEventListener("click", function() {
    if (theme === "light") {
        themeBtn.innerText = "🌙"
        theme = "dark"
        containerEl.classList.add("dark")
        containerEl.classList.remove("light")
    } else {
        themeBtn.innerText = "☀️"
        theme = "light"
        containerEl.classList.remove("dark")
        containerEl.classList.add("light")
    }
    localStorage.setItem("theme", theme)
})

function conversionDOM(conversion, num) {
    return `
        <div>
            <h2>${conversion.title}</h2>
            <p>${num} ${conversion.unitMetric} = ${conversion.metricToImperial(num).toFixed(3)} ${conversion.unitImperial} | ${num} ${conversion.unitImperial} = ${conversion.imperialToMetric(num).toFixed(3)} ${conversion.unitMetric}</p>
        </div>
    `
}

function renderConversions(num) {
    let conversionsDOM = ""
    for (let i = 0; i < conversions.length; i++) {
        conversionsDOM += conversionDOM(conversions[i], num)
    }
    containerEl.innerHTML = conversionsDOM
}

const conversions = [
    {
        title: "Length (Meter/Feet)",
        unitMetric: "meters",
        metricToImperial: function(num) {
            return num * 3.281
        },
        unitImperial: "feet",
        imperialToMetric: function(num) {
            return num / 3.281
        }
    },
    {
        title: "Volume (Liters/Gallons)",
        unitMetric: "liters",
        metricToImperial: function(num) {
            return num * 0.264
        },
        unitImperial: "gallons",
        imperialToMetric: function(num) {
            return num / 0.264
        }
    },
        {
        title: "Mass (Kilograms/Pounds)",
        unitMetric: "kilograms",
        metricToImperial: function(num) {
            return num * 2.204
        },
        unitImperial: "pounds",
        imperialToMetric: function(num) {
            return num / 2.204
        }
    },
        {
        title: "Temperature (Celsius/Farenheit)",
        unitMetric: "Celsius",
        metricToImperial: function(num) {
            return num * 9/5 + 32
        },
        unitImperial: "Farenheit",
        imperialToMetric: function(num) {
            return (num - 32) * 5/9
        }
    }    
]
