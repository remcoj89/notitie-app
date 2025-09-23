'use strict';

/*
 * MODULE IMPORT
 */
import { addEventOnElements, getGreetingsMessage } from "./utils.js";
import { Tooltip } from "./tooltip.js";

/*
 * TOGGLE SIDEBAR in small screens
 */
const sideBar = document.querySelector('[data-sidebar]');
const sideBarToggler = document.querySelectorAll('[data-sidebar-toggler]');
const sideBarOverlay = document.querySelector('[data-side-bar-overlay]');

addEventOnElements( sideBarToggler, 'click', function () {
    sideBar.classList.toggle('active');
    sideBarOverlay.classList.toggle('active');
})

/*
 * Show greetings message on the home page
 */

const greetingsMessage = document.querySelector('[data-greeting]');
const currentHour = new Date().getHours();

greetingsMessage.textContent = getGreetingsMessage(currentHour);

/*
 * Show day and date on the home page
 */

const currentDate = document.querySelector('[data-current-date]');
currentDate.textContent = new Date().toLocaleDateString('nl-NL', { weekday: 'long', month: 'long', day: 'numeric' }) ;


/*
* Initialize tooltip behavior for all DOM elements with the 'data-tooltip' attribute.
*/

const tooltipElements = document.querySelectorAll('[data-tooltip]');

tooltipElements.forEach( element => {
    Tooltip(element);
});