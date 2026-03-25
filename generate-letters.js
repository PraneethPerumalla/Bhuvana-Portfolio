const fs = require('fs');
const TextToSVG = require('text-to-svg');
const t = TextToSVG.loadSync();
const words = "MANAPRIYA".split("");

words.forEach((char, index) => {
    const varName = `${char}${index}`;
    const p = t.getD(char, {x: 0, y: 0, fontSize: 1000});
    const componentStr = `import React from 'react';

const ${varName} = props => (
  <svg {...props} viewBox="0 -800 1000 1000" fill="currentColor">
    <path d="${p}" />
  </svg>
);

export default ${varName};`;

    fs.writeFileSync(`components/AfzalImdad/afzalImdadSVGs/${varName}.js`, componentStr);
    console.log(`Created ${varName}.js`);
});
