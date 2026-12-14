let tileSize
const tileCount = 16

const colorPalette = 'defaultColors'

const defaultColors = new Map([
	['tile', '#f6e6cb'],
	['background', '#899097'],
	['dot', '#1a1a1a'],
])

function setup() {
	createCanvas(1024, 1024)

	noiseSeed(1957)

	tileSize = min(width, height) / tileCount

	noStroke()
	rectMode(CENTER)
}

function draw() {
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
	const amplitude = 0.4
	return (1 - amplitude * (1 - cos(TAU * t)) / 2) * (tileSize * 0.94)
}

function dotValue(x, y) {
	const maxRing = floor((tileCount - 1) / 2)
	const ring = min(x, y, tileCount - 1 - x, tileCount - 1 - y)
	const t = maxRing === 0 ? 0 : ring / maxRing
	const amplitude = 1.2
	return (1 - amplitude * (1 - sin(PI * t)) / 2) * (tileSize / 2)
}

function getColor(key) {
	switch (colorPalette) {
		default:
			return color(defaultColors.get(key))
	}
}
