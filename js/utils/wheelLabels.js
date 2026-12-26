// @ts-check

/** @typedef {import("../types.js").FittedWheelLabel} FittedWheelLabel */

/** Segment layout as fractions of the wheel radius, from the center to the rim. */
export const WheelLabelGeometry = Object.freeze({
    ICON_CENTER: 0.42,
    ICON_SIZE: 0.18,
    TEXT_INNER_EDGE: 0.53,
    TEXT_OUTER_EDGE: 0.94,
    RIM_LIMIT: 0.98,
    SIDE_MARGIN: 0.02,
    MAX_FONT: 0.15,
    MIN_FONT: 0.05,
    FONT_STEP: 0.0025
});

const LINE_HEIGHT_FACTOR = 1.1;

/** Fill lines from the rim toward the center. Return null when the text does not fit. */
function fitLines({ words, radius, segmentAngle, fontPx, measureText }) {
    const lineHeight = fontPx * LINE_HEIGHT_FACTOR;
    const lines = [];
    let wordIndex = 0;
    while (wordIndex < words.length) {
        const lineRadius = radius * WheelLabelGeometry.TEXT_OUTER_EDGE - lineHeight / 2 - lines.length * lineHeight;
        const innerEdge = lineRadius - fontPx / 2;
        if (innerEdge < radius * WheelLabelGeometry.TEXT_INNER_EDGE) {
            return null;
        }
        const segmentHalfWidth = segmentAngle < Math.PI
            ? innerEdge * Math.tan(segmentAngle / 2) - radius * WheelLabelGeometry.SIDE_MARGIN
            : Infinity;
        const rimHalfWidth = Math.sqrt((radius * WheelLabelGeometry.RIM_LIMIT) ** 2 - (lineRadius + fontPx / 2) ** 2);
        const maxWidth = 2 * Math.min(segmentHalfWidth, rimHalfWidth);
        let text = "";
        while (wordIndex < words.length) {
            const candidate = text ? `${text} ${words[wordIndex]}` : words[wordIndex];
            if (measureText(candidate, fontPx) > maxWidth) {
                break;
            }
            text = candidate;
            wordIndex += 1;
        }
        if (!text) {
            return null;
        }
        lines.push({ text, radius: lineRadius });
    }
    return lines;
}

/**
 * Find the largest text size that keeps a dish name inside its wheel segment and clear of the food icon.
 *
 * @param {{ text: string, radius: number, segmentAngle: number, measureText: (text: string, fontPx: number) => number }} options
 * @returns {FittedWheelLabel} Text size and the lines with their distance from the wheel center.
 */
export function fitSegmentLabel({ text, radius, segmentAngle, measureText }) {
    const words = text.split(/\s+/).filter(Boolean);
    const { MAX_FONT, MIN_FONT, FONT_STEP } = WheelLabelGeometry;
    const stepCount = Math.round((MAX_FONT - MIN_FONT) / FONT_STEP);
    for (let step = 0; step <= stepCount; step += 1) {
        const fontPx = radius * (MAX_FONT - step * FONT_STEP);
        const lines = fitLines({ words, radius, segmentAngle, fontPx, measureText });
        if (lines) {
            return { fontPx, lines };
        }
    }
    throw new Error(`Wheel label does not fit its segment: ${text}`);
}
