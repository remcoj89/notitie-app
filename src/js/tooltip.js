'use-strict';

/*
 * Attaches a tooltip behavior to a specified DOM element.
 * When element is hovered over, a tooltip with the text from the element's 'data-tooltip' attribute is displayed.
 * 
 * @param {HTMLElement} element - The DOM element to which the tooltip behavior will be attached.
 */

export const Tooltip = (function(element) {

    const tooltip = document.createElement('span');
    tooltip.classList.add('tooltip', 'text-body-small');
    // const tooltipText = element.getAttribute('data-tooltip');
    
    element.addEventListener('mouseenter', function() {
        tooltip.textContent = this.dataset.tooltip;

        const { top, left, height, width } = element.getBoundingClientRect();

        tooltip.style.top = top + height + 4 + 'px';
        tooltip.style.left = `${left + (width / 2)}px`;
        tooltip.style.transform = 'translateX(-50%, 0)';
        
        document.body.appendChild(tooltip);
    });
    element.addEventListener('mouseleave', function() {
         document.body.removeChild(tooltip);
    });

}) 
