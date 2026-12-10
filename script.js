const carousel = document.getElementById('carousel')
const prevBtn = document.getElementById('prevBtn')
const nextBtn = document.getElementById('nextBtn')
const indicators = document.getElementById('indicators')
const playPauseBtn = document.getElementById('playPauseBtn')
const carouselInstruction = document.getElementById('carouselInstruction')

let currentIndex = 0
const items = document.querySelectorAll('.carousel-item')
const totalItems = items.length
let autoPlayInterval 
let isPlaying = true

for(let i = 0; i < totalItems; i++) {
    const dot = document.createElement('div')
    dot.classList.add('indicator')
    if(i === 0) dot.classList.add('active')
    dot.addEventListener('click', () => {
        goToSlide(i)
        if(isPlaying) resetAutoPlay()
    })
    indicators.appendChild(dot)
}

function updateIndicators() {
    document.querySelectorAll('.indicator').forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentIndex)
    })
}

function goToSlide(index) {
    currentIndex = index
    carousel.style.transform = `translateX(-${currentIndex * 100}%)`
    updateIndicators()
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % totalItems
    goToSlide(currentIndex)
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + totalItems) % totalItems
    goToSlide(currentIndex)
}

function startAutoPlay() {
    autoPlayInterval = setInterval(nextSlide, 3000)
    isPlaying = true
    playPauseBtn.innerHTML = "⏸️ Pausar Galería"
    carouselInstruction.innerHTML = "Presione el botón para pausar la reproducción automática"
}

function stopAutoPlay() {
    clearInterval(autoPlayInterval)
    isPlaying = false
    playPauseBtn.innerHTML = "▶️ Reanudar Galería"
    carouselInstruction.innerHTML = "La reproducción automática está pausada. Presione el botón para despausar"
}

function resetAutoPlay() {
    stopAutoPlay()
    startAutoPlay()
}

nextBtn.addEventListener('click', () => {
    nextSlide()
    if(isPlaying) resetAutoPlay()
})

prevBtn.addEventListener('click', () => {
    prevSlide()
    if(isPlaying) resetAutoPlay()
})

playPauseBtn.addEventListener('click', () => {
    if (isPlaying) {
        stopAutoPlay()
    } else {
        startAutoPlay()
    }
})

startAutoPlay()
