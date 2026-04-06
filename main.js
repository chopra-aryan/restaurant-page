/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/about.js"
/*!**********************!*\
  !*** ./src/about.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   displayAbout: () => (/* binding */ displayAbout)\n/* harmony export */ });\nfunction displayAbout(){\r\n    const content = document.getElementById('content');\r\n    content.innerText = \"\";\r\n\r\n    const h1Tag = document.createElement('h1');\r\n    h1Tag.innerText = \"About us\";\r\n    content.appendChild(h1Tag);\r\n\r\n    const pTag = document.createElement('p');\r\n    pTag.innerText = 'This is again one of those paragraphs which i have no idea what to write about therefore just writing whatever clicks to the mind at the moment for the sake of getting this done and hopefully get a little better at touch typing than ususal.';\r\n\r\n    content.append(pTag);\r\n\r\n\r\n}\n\n//# sourceURL=webpack://restaurant-page/./src/about.js?\n}");

/***/ },

/***/ "./src/home.js"
/*!*********************!*\
  !*** ./src/home.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   displayHome: () => (/* binding */ displayHome)\n/* harmony export */ });\n\r\nfunction displayHome(){\r\n    const content = document.getElementById('content');\r\n    content.innerHTML = '';\r\n\r\n    const h1Tag = document.createElement('h1');\r\n    h1Tag.innerText = 'Welcome to the AC Kitchen';\r\n    \r\n    content.append(h1Tag);\r\n\r\n    const pTag = document.createElement('p');\r\n    pTag.innerText = 'Just some facts about AC kitchen, not giving much thoughts ust need to add some text to make it look like something is there, as apparently lorem impsum shortcut is not working in js. you know what i meant, you might have been there yourself but yeah, just wanted to add a paragraph.';\r\n    content.append(pTag);\r\n}\r\n\r\n\n\n//# sourceURL=webpack://restaurant-page/./src/home.js?\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _about_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./about.js */ \"./src/about.js\");\n/* harmony import */ var _home_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./home.js */ \"./src/home.js\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n\r\n\r\n\r\n\r\nconst home = document.getElementById('home');\r\nconst menu = document.getElementById('menu');\r\nconst about = document.getElementById('about');\r\n\r\n(0,_menu_js__WEBPACK_IMPORTED_MODULE_2__.displayMenu)();\r\n\r\nhome.addEventListener('click', ()=>{\r\n    (0,_home_js__WEBPACK_IMPORTED_MODULE_1__.displayHome)();\r\n});\r\n\r\nmenu.addEventListener('click', ()=>{\r\n    (0,_menu_js__WEBPACK_IMPORTED_MODULE_2__.displayMenu)();\r\n})\r\n\r\nabout.addEventListener('click', ()=>{\r\n    ;(0,_about_js__WEBPACK_IMPORTED_MODULE_0__.displayAbout)();\r\n})\r\n\n\n//# sourceURL=webpack://restaurant-page/./src/index.js?\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   displayMenu: () => (/* binding */ displayMenu)\n/* harmony export */ });\nfunction displayMenu(){\r\n\r\n    const content = document.getElementById('content');\r\n    content.innerText = '';\r\n\r\n    const h1Tag = document.createElement('h1');\r\n    h1Tag.innerText = \"Today's specials:\";\r\n    content.appendChild(h1Tag);\r\n\r\n    const menuItems = ['Butter Chicken', 'Garlic 101', \"Yam's supermacy\", 'Health in a bowl', 'Yogurt runway', '24 hour lamb'];\r\n\r\n    const ulTag = document.createElement('ul');\r\n\r\n    menuItems.forEach((item) => {\r\n        const liTag = document.createElement('li');\r\n        liTag.innerText = item;\r\n        ulTag.appendChild(liTag);\r\n    });\r\n\r\n    content.appendChild(ulTag);\r\n    \r\n\r\n}\n\n//# sourceURL=webpack://restaurant-page/./src/menu.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;