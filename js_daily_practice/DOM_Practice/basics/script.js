'use strict';
// Part A: Selecting and reading
// 1. Select #main-title and log the whole element. Then log only its text with // .textContent.
console.log(document.querySelector('#main-title'));
console.log(document.querySelector('#main-title').textContent);

// 2. Select .tagline and log its text. Two elements have this class, so which one
// do you get? Explain why in a comment.
console.log(document.querySelector('.tagline'));
console.log(document.querySelector('.tagline').textContent);
// it will be giving the first matching the css selector because query selector returns the first matching element from the specified css selector

// 3. Log the text of .product-name, .price and .count, each on its own line.
console.log(document.querySelector('.product-name').textContent);
console.log(document.querySelector('.price').textContent);
console.log(document.querySelector('.count').textContent);

// 4. Log .price text, then check its typeof. Convert it to a number with Number() // and log the type again.
console.log(document.querySelector('.price').textContent);
console.log(typeof(document.querySelector('.price').textContent));
console.log((Number(document.querySelector('.price').textContent)));
console.log(typeof(Number(document.querySelector('.price').textContent)));

// 5. Select .stock and log both .textContent and .innerHTML. Compare what you see. // What extra thing does innerHTML show?
console.log(document.querySelector('.stock').textContent);
console.log(document.querySelector('.stock').innerHTML);
// textContent returns only the text content of the specified element while the innerHTML gives the complete html part of code lies under the opening and closing tag of the specified element

// Part B: Changing text
// 6. Change #main-title to 'Mega Shop' using .textContent.
document.querySelector('#main-title').textContent = "Mega Shop";
// 7. Change .status to 'Ready to buy!'.
document.querySelector('.status').textContent = 'Ready to Buy!';
// 8. Change .product-name to 'Gaming Laptop' and .price to 65000.
document.querySelector('.product-name').textContent = "Gaming laptop";
document.querySelector('.price').textContent = "65000";

// 9. Store the stock count in a variable: let count = 10;. Reduce it by one three times, updating .count on the page after each reduction.
let count = 10;
count--;
document.querySelector('.count').textContent = count; // 9
count--;
document.querySelector('.count').textContent = count; // 8
count--;
document.querySelector('.count').textContent = count; // 7
// 10. Use a template literal to set .status to Only 7 items left where 7 comes
// from the count variable.
document.querySelector('.status').textContent = `Only ${count} items left`;

// Part C: textContent vs innerText vs innerHTML
// 11. Set .status using .innerHTML to '<b>Sale!</b> 20% off'. // Then set it again using .textContent with the same string.// What is the difference on the page?
document.querySelector('.status').innerHTML = '<b>Sale!</b> 20% off';
// document.querySelector('.status').textContent = '<b>Sale!</b> 20% off';

// innerHTML add that as an opening and closing tag as the complete html but
// textcontent add that element as a text
// 12. Use .innerHTML to put an <em> tag around the word Laptop in // .product-name.
document.querySelector('.product-name').innerHTML = 'Gaming <em> Laptop </em>';

// 13. Use .innerHTML on .cart to add three list items: <li>Mouse</li>,// <li>Keyboard</li>, <li>Monitor</li>.
document.querySelector('.cart').innerHTML = '<li>Mouse</li> <li>Keyboard</li> <li>Monitor</li>';
// 14. In the console, set .stock with .innerText and then log .innerText // and .textContent of .product (the whole div). Note any differences in // spacing or hidden text. In a comment, write one sentence on how innerText // differs from textContent.

console.log(document.querySelector('.stock').innerText);
console.log(document.querySelector('.stock').textContent);
// right now there is no difference which i found but difference i know is innertext
// returns only the visible human readable text as it appeared on the screen but text content give the raw text
