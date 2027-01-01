// @ts-check
import { renderPrivacyInformation } from '../ui/privacy.js';
import { renderStoreCredits } from '../ui/storeLinks.js';

const main = document.querySelector('main');
renderPrivacyInformation(main);
renderStoreCredits(main);
