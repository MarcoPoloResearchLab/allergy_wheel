// @ts-check
import { StoreConfiguration, StorePlatform, StoreText } from '../constants.js';

/**
 * Official store artwork, used without modification.
 * These paths stay outside constants.js because the mobile package embeds every asset named there.
 */
const StoreBadgePath = Object.freeze({
    [StorePlatform.ANDROID]: '/assets/img/google-play-badge.png',
    [StorePlatform.IOS]: '/assets/img/app-store-badge.svg'
});

/** Render validated store destinations without a placeholder download action. */
export function renderStoreLinks(links, documentReference = document) {
    const section = documentReference.createElement('aside');
    section.id = StoreConfiguration.ELEMENT_ID;
    section.hidden = links.length === 0;
    section.setAttribute('aria-label', StoreText.TITLE);
    for (const entry of links) {
        const link = documentReference.createElement('a');
        link.href = entry.url;
        link.dataset.platform = entry.platform;
        const badge = documentReference.createElement('img');
        badge.src = StoreBadgePath[entry.platform];
        badge.alt = entry.platform === StorePlatform.IOS ? StoreText.IOS : StoreText.ANDROID;
        link.append(badge);
        section.append(link);
    }
    const privacy = documentReference.createElement('a');
    privacy.href = StoreText.PRIVACY_PATH;
    privacy.textContent = StoreText.PRIVACY;
    const footer = documentReference.createElement('footer');
    footer.append(section, privacy);
    requestAnimationFrame(() => documentReference.body.append(footer));
}

/** Credit the store trademarks beside the privacy and support information. */
export function renderStoreCredits(main) {
    const credits = document.createElement('p');
    credits.id = StoreConfiguration.CREDITS_ID;
    credits.textContent = StoreText.CREDITS;
    main.append(credits);
}
