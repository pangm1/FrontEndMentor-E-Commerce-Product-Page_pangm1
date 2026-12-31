const dialogElement = document.getElementById('header-nav');
const styleRules = document.styleSheets[0].cssRules;

const mediaRules = Array.from(styleRules).filter((rule) => { return rule instanceof CSSMediaRule });
const matched = mediaRules.find((rule) => { return rule.conditionText.includes('width >') }).conditionText;
const mediaQuery = window.matchMedia(matched);
mediaQuery.addEventListener('change', handleMediaChange);


// console.log("Hello World!");
// console.log(dialogElement, styleRules, mediaRules, matched);

/* media change */

function handleMediaChange(event) {
    const dialogDisplay = window.getComputedStyle(dialogElement).display;
    // console.log(dialogDisplay);
    if (dialogDisplay === 'block') {
        dialogElement.close();
        dialogElement.role = 'presentation';
    }
    else {
        dialogElement.removeAttribute('role');
    }
}

handleMediaChange(null);

/* live regions */

const liveQuantity = document.getElementById('live-quantity');
const quantity = document.getElementById('quantity');

quantity.addEventListener('input', handleQuantityInput);

function handleQuantityInput(event) {
    liveQuantity.textContent = quantity.value;
};


const liveFormStatus = document.getElementById('live-form-status');
const form = document.forms[0];

form.addEventListener('success', handleSuccess);

function handleSuccess(event) {
    requestAnimationFrame(() => {
        liveFormStatus.textContent = "";
        requestAnimationFrame(() => {
            liveFormStatus.textContent = "Item added to cart";
        });
    });
}