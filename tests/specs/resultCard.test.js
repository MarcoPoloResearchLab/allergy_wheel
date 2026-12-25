// @ts-check

import { defineSuite } from "../harness.js";
import { assertEqual } from "../assert.js";
import { NormalizationEngine } from "../../js/utils/utils.js";
import { AvatarId } from "../../js/constants.js";
import { ResultCard } from "../../js/ui/lastCard.js";

const dish = { id: "pad_thai", emoji: "🍜", name: "Pad Thai", cuisine: "Thai", ingredients: ["rice noodles", "peanuts"] };

/** Build a result card with the elements that the game page supplies. */
function createResultCard() {
    const reveal = document.createElement("section");
    reveal.innerHTML = '<h3></h3><span class="tag"></span><div class="banner"><svg viewBox="0 0 100 100"></svg><p></p></div>'
        + '<div class="ingredients"></div><div class="actions"></div>';
    const card = new ResultCard({
        documentReference: document,
        revealSectionElement: reveal,
        dishTitleElement: reveal.querySelector("h3"),
        dishCuisineElement: reveal.querySelector(".tag"),
        resultBannerElement: reveal.querySelector(".banner"),
        resultTextElement: reveal.querySelector("p"),
        ingredientsContainerElement: reveal.querySelector(".ingredients"),
        faceSvgElement: reveal.querySelector("svg"),
        normalizationEngine: new NormalizationEngine([{ pattern: "peanut", flags: "i", token: "peanuts" }]),
        allergensCatalog: [],
        avatarMap: new Map([[AvatarId.DEFAULT, "/assets/avatars/sunny.svg"]]),
        selectedAvatarId: AvatarId.DEFAULT
    });
    return { card, reveal };
}

const hasReaction = (reveal) => reveal.querySelector("svg .face__reaction") !== null
    && reveal.querySelector("svg").classList.contains("face--allergic");

defineSuite("Result card", (test) => {
    test("show the character's reaction and name the selected allergen", () => {
        const cases = [
            { description: "dish with the allergen", token: "peanuts", label: "Peanuts", reaction: true, text: "Contains your allergen: Peanuts" },
            { description: "dish without the allergen", token: "fish", label: "Fish", reaction: false, text: "No Fish here. Yum!" }
        ];
        for (const { description, token, label, reaction, text } of cases) {
            const { card, reveal } = createResultCard();
            const result = card.populateRevealCard({ dish, selectedAllergenToken: token, selectedAllergenLabel: label });
            assertEqual(result.hasTriggeringIngredient, reaction, `allergen detection: ${description}`);
            assertEqual(reveal.querySelector("p").textContent, text, `result text: ${description}`);
            assertEqual(reveal.querySelector("svg image") !== null, true, `character is shown: ${description}`);
            assertEqual(hasReaction(reveal), reaction, `allergic reaction: ${description}`);
        }
    });

    test("clear the reaction after an allergen result", () => {
        const { card, reveal } = createResultCard();
        card.populateRevealCard({ dish, selectedAllergenToken: "peanuts", selectedAllergenLabel: "Peanuts" });
        card.populateRevealCard({ dish, selectedAllergenToken: "fish", selectedAllergenLabel: "Fish" });
        assertEqual(hasReaction(reveal), false, "the next result starts with a healthy character");
        card.populateRevealCard({ dish, selectedAllergenToken: "peanuts", selectedAllergenLabel: "Peanuts" });
        card.showWinningCard();
        assertEqual(hasReaction(reveal), false, "the winning card shows a healthy character");
    });
});
