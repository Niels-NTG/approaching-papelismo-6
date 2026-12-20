let tileSize
let tileCount = 16
let curveDepthModifier = 0

let colorPaletteIndex = 0

const defaultColors = new Map([
	['tile', '#f6e6cb'],
	['background', '#899097'],
	['dot', '#1a1a1a'],
])

const darkMode = new Map([
	['tile', '#474448'],
	['background', '#2D232E'],
	['dot', '#E0DDCF'],
])

const forest = new Map([
	['tile', '#1A936F'],
	['background', '#114B5F'],
	['dot', '#88D498'],
])

const berry = new Map([
	['tile', '#521945'],
	['background', '#640D14'],
	['dot', '#912F56'],
])

const ocean = new Map([
	['tile', '#00A9A5'],
	['background', '#092327'],
	['dot', '#0B5351'],
])

const colorPalletes = [defaultColors, darkMode, forest, berry, ocean]

function setup() {
	createCanvas(1024, 1024)

	noiseSeed(1957)

	noStroke()
	rectMode(CENTER)
}

function draw() {
	tileCount = max(tileCount, 5)
	tileSize = min(width, height) / tileCount

	background(getColor('background'))

	for (let x = 0; x < tileCount; x++) {
		for (let y = 0; y < tileCount; y++) {
			const tilePos = tilePosition(x, y)
			const s = tileValue(x, y)
			fill(getColor('tile'))
			rect(tilePos.x, tilePos.y, s)
			fill(getColor('dot'))
			ellipse(tilePos.x, tilePos.y, dotValue(x, y))
		}
	}
}

function tilePosition(x, y) {
	const offsetX = (noise(x + y) - 0.5) * (tileSize * 0.04)
	const offsetY = (noise(y - x) - 0.5) * (tileSize * 0.04)
	return createVector(
		(tileSize / 2) + (x * tileSize) + offsetX,
		(tileSize / 2) + (y * tileSize) + offsetY,
	)
}

function tileValue(x, y) {
	const maxRing = floor((tileCount - 1) / 2)
	const ring = min(x, y, tileCount - 1 - x, tileCount - 1 - y)
	const t = maxRing === 0 ? 0 : ring / maxRing
	const amplitude = max(0, 0.4 + curveDepthModifier)
	return (1 - amplitude * (1 - cos(TAU * t)) / 2) * (tileSize * 0.94)
}

function dotValue(x, y) {
	const maxRing = floor((tileCount - 1) / 2)
	const ring = min(x, y, tileCount - 1 - x, tileCount - 1 - y)
	const t = maxRing === 0 ? 0 : ring / maxRing
	const amplitude = 1.2 + curveDepthModifier
	return (1 - amplitude * (1 - sin(PI * t)) / 2) * (tileSize / 2)
}

function getColor(key) {
	return color(colorPalletes[colorPaletteIndex].get(key))
}

function keyPressed() {
	if (key === 'ArrowRight' || key === 'd') {
		tileCount++
	} else if (key === 'ArrowLeft' || key === 'a') {
		tileCount--
	} else if (key === 'ArrowUp' || key === 'w') {
		curveDepthModifier += 0.02
	} else if (key === 'ArrowDown' || key === 's') {
		curveDepthModifier -= 0.02
	} else if (key === 'c') {
		colorPaletteIndex++
		colorPaletteIndex = colorPaletteIndex % colorPalletes.length
	}
}
