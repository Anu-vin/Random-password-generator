const resultEl = document.getElementById('result');
const lengthEl = document.getElementById('length');
const initialTextEl = document.getElementById('initialText');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateEl = document.getElementById('generate');
const clipboardEl = document.getElementById('clipboard');

const randomFunc = {
    upper: () => String.fromCharCode(Math.floor(Math.random() * 26) + 65),
    lower: () => String.fromCharCode(Math.floor(Math.random() * 26) + 97),
    number: () => String.fromCharCode(Math.floor(Math.random() * 10) + 48),
    symbol: () => "!@#$%^&*(){}[]=<>/,.".charAt(Math.floor(Math.random() * 20))
};

generateEl.addEventListener('click', () => {
    const length = +lengthEl.value;
    const initialText = initialTextEl.value;
    const hasUpper = uppercaseEl.checked;
    const hasLower = lowercaseEl.checked;
    const hasNumber = numbersEl.checked;
    const hasSymbol = symbolsEl.checked;

    resultEl.innerText = generatePassword(hasUpper, hasLower, hasNumber, hasSymbol, length, initialText);
});

function generatePassword(upper, lower, number, symbol, length, initialText) {
    let generatedPassword = initialText;
    const typesCount = upper + lower + number + symbol;
    const typesArr = [{upper}, {lower}, {number}, {symbol}].filter(item => Object.values(item)[0]);

    if(typesCount === 0) return initialText || '';

    for(let i = 0; i < length; i += typesCount) {
        typesArr.forEach(type => {
            const funcName = Object.keys(type)[0];
            generatedPassword += randomFunc[funcName]();
        });
    }
    // Trim to exact length requested + initial text
    return generatedPassword.slice(0, length + initialText.length);
}

// Copy to Clipboard logic
clipboardEl.addEventListener('click', () => {
    const password = resultEl.innerText;
    if(!password) return;
    navigator.clipboard.writeText(password);
    alert('Password copied to clipboard!');
});