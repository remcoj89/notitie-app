'use strict';

/* 
 * Attaches an event listener to a collection of elements
 * @param {Array<HTMLElements>} elements - An array of DOM elements to attacht hte event listener to.
 * @param {string} eventType - The type of the event (e.g., 'click', 'mouseover')
 * @param {Function} callback - The function to be executed when the event is occurs.
 *
*/

const addEventOnElements = function (elements, eventType, callback) {
    elements.forEach( element => {
        element.addEventListener(eventType, callback);
    });
}

/* 
 * Generates a greeting message based on the current time of day.
 * 
 * @param {number} - Currenthour (0 - 23) to determain the appropiated greeting.
 * @return {string} - A greeting message corresponding to the time of day.
*/

const getGreetingsMessage = function (currentHour) {
    const greeting = 
    currentHour < 6 ? 'nacht' : 
    currentHour < 12 ? 'morgen' : 
    currentHour < 18 ? 'middag' : 
    currentHour <= 23 ? 'avond' : 'nacht';

    return `Goede ${greeting}`;
}
   


export { addEventOnElements, getGreetingsMessage };