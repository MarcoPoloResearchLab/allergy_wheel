// @ts-check

const SVG_NAMESPACE = "http://www.w3.org/2000/svg";

/** Class for the character while the reaction is visible. */
export const ALLERGIC_FACE_CLASS = "face--allergic";

const REACTION_CLASS = "face__reaction";

/** The shapes use the 100 by 100 face view box and suit every character. */
const reactionShapes = Object.freeze([
    { tag: "ellipse", className: "face__cheek", attributes: { cx: 14, cy: 64, rx: 17, ry: 15 } },
    { tag: "ellipse", className: "face__cheek", attributes: { cx: 86, cy: 64, rx: 17, ry: 15 } },
    { tag: "ellipse", className: "face__shine", attributes: { cx: 9, cy: 58, rx: 4, ry: 3 } },
    { tag: "ellipse", className: "face__shine", attributes: { cx: 81, cy: 58, rx: 4, ry: 3 } },
    { tag: "circle", className: "face__spot", attributes: { cx: 46, cy: 29, r: 4 } },
    { tag: "circle", className: "face__spot", attributes: { cx: 47, cy: 13, r: 3 } },
    { tag: "circle", className: "face__spot", attributes: { cx: 60, cy: 23, r: 4.5 } },
    { tag: "circle", className: "face__spot", attributes: { cx: 40, cy: 86, r: 3.5 } },
    { tag: "circle", className: "face__spot", attributes: { cx: 58, cy: 90, r: 3 } },
    { tag: "path", className: "face__sweat", attributes: { d: "M86 8c6 9 9 13 9 18a9 9 0 0 1-18 0c0-5 3-9 9-18z" } }
]);

/** Draw puffed cheeks, hives, and a sweat drop over the selected character. */
export function createAllergicReaction(documentReference) {
    const reaction = documentReference.createElementNS(SVG_NAMESPACE, "g");
    reaction.setAttribute("class", REACTION_CLASS);
    for (const { tag, className, attributes } of reactionShapes) {
        const shape = documentReference.createElementNS(SVG_NAMESPACE, tag);
        shape.setAttribute("class", className);
        for (const [name, value] of Object.entries(attributes)) shape.setAttribute(name, String(value));
        reaction.append(shape);
    }
    return reaction;
}
