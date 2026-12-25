// @ts-check

import { defineSuite } from "../harness.js";
import { assertDeepEqual, assertEqual } from "../assert.js";
import { WheelLabelGeometry, fitSegmentLabel } from "../../js/utils/wheelLabels.js";

const segmentAngle = Math.PI / 4;
const measureText = (text, fontPx) => text.length * fontPx * 0.6;

defineSuite("Wheel labels", (test) => {
    test("keep each dish name inside its segment and clear of its food icon", () => {
        const cases = [
            { description: "short name on a phone", text: "Falafel", radius: 157 },
            { description: "long name on a phone", text: "Peanut Butter Banana Toast", radius: 157 },
            { description: "long name on a desktop", text: "Peanut Butter Banana Toast", radius: 342 },
            { description: "long word on a small wheel", text: "Italian Spanakopita", radius: 66 }
        ];
        for (const { description, text, radius } of cases) {
            const { fontPx, lines } = fitSegmentLabel({ text, radius, segmentAngle, measureText });
            assertEqual(lines.map((line) => line.text).join(" "), text, `every word is shown: ${description}`);
            const iconOuterEdge = radius * (WheelLabelGeometry.ICON_CENTER + WheelLabelGeometry.ICON_SIZE / 2);
            for (const line of lines) {
                const halfWidth = measureText(line.text, fontPx) / 2;
                const innerEdge = line.radius - fontPx / 2;
                assertEqual(innerEdge >= iconOuterEdge, true, `"${line.text}" clears the icon: ${description}`);
                assertEqual(Math.atan(halfWidth / innerEdge) <= segmentAngle / 2, true, `"${line.text}" stays in the segment: ${description}`);
                assertEqual(Math.hypot(line.radius, halfWidth) <= radius, true, `"${line.text}" stays on the wheel: ${description}`);
            }
        }
    });

    test("give short names larger text than long names", () => {
        const short = fitSegmentLabel({ text: "Falafel", radius: 157, segmentAngle, measureText });
        const long = fitSegmentLabel({ text: "Peanut Butter Banana Toast", radius: 157, segmentAngle, measureText });
        assertEqual(short.fontPx > long.fontPx, true, "short names use the available space");
    });

    test("scale with the wheel", () => {
        const small = fitSegmentLabel({ text: "Shrimp Alfredo", radius: 100, segmentAngle, measureText });
        const large = fitSegmentLabel({ text: "Shrimp Alfredo", radius: 300, segmentAngle, measureText });
        assertDeepEqual(large.lines.map((line) => line.text), small.lines.map((line) => line.text), "line breaks match");
        assertEqual(Math.round(large.fontPx / small.fontPx), 3, "text size follows the wheel size");
    });
});
