// --- Reusable Dropdown Logic Module ---
        
        /**
         * The core logic for initializing and controlling dropdowns.
         * It is designed to be reusable for any element with the class .reusable-dropdown.
         */
        const DropdownController = (() => {

            /**
             * Toggles the 'active' class on the menu element, which controls visibility via CSS.
             * @param {HTMLElement} dropdownElement The root .reusable-dropdown element.
             * @param {boolean} forceState Optional. If provided, forces the state (true for open, false for close).
             */
            const toggleDropdown = (dropdownElement, forceState) => {
                const menu = dropdownElement.querySelector('.dropdown-menu');
                if (!menu) return;

                const isActive = menu.classList.contains('active');
                
                // Determine the desired state (open or close)
                let newState = forceState !== undefined ? forceState : !isActive;

                // Close all other dropdowns unless we are forcing an open state
                if (newState) {
                    closeAllDropdowns(dropdownElement);
                }

                if (newState) {
                    menu.classList.add('active');
                } else {
                    menu.classList.remove('active');
                }
            };

            /**
             * Closes all dropdowns on the page except for the one passed as an argument.
             * @param {HTMLElement} excludeElement The dropdown root element to exclude from closing.
             */
            const closeAllDropdowns = (excludeElement = null) => {
                document.querySelectorAll('.reusable-dropdown').forEach(dropdown => {
                    if (dropdown !== excludeElement) {
                        const menu = dropdown.querySelector('.dropdown-menu');
                        if (menu && menu.classList.contains('active')) {
                             menu.classList.remove('active');
                        }
                    }
                });
            };

            /**
             * Initializes event listeners for a single dropdown component.
             * It uses the data-trigger attribute to determine 'click' or 'hover' behavior.
             * @param {HTMLElement} dropdownElement The root .reusable-dropdown element.
             */
            const initDropdown = (dropdownElement) => {
                const triggerButton = dropdownElement.querySelector('.dropdown-trigger');
                const triggerType = dropdownElement.dataset.trigger; // Get 'click' or 'hover' from data-trigger="____"

                if (!triggerButton) return;

                // --- 1. Handle Click Trigger ---
                if (triggerType === 'click') {
                    triggerButton.addEventListener('click', (e) => {
                        e.stopPropagation(); // Prevent document listener from immediately closing it
                        toggleDropdown(dropdownElement);
                    });
                } 
                
                // --- 2. Handle Hover Trigger ---
                else if (triggerType === 'hover') {
                    // Open on mouse entry
                    dropdownElement.addEventListener('mouseenter', () => {
                        toggleDropdown(dropdownElement, true); // Force open
                    });
                    // Close on mouse exit
                    dropdownElement.addEventListener('mouseleave', () => {
                        toggleDropdown(dropdownElement, false); // Force close
                    });
                }

                // Close dropdown if a menu item is clicked
                dropdownElement.querySelectorAll('.dropdown-menu a, .dropdown-menu button').forEach(item => {
                    item.addEventListener('click', () => toggleDropdown(dropdownElement, false));
                });
            };

            /**
             * The main initialization function run on page load.
             */
            const init = () => {
                // Attach a listener to the whole document to close all menus when the user clicks anywhere else
                document.addEventListener('click', closeAllDropdowns);

                // Find all dropdown instances on the page and initialize them
                document.querySelectorAll('.reusable-dropdown').forEach(initDropdown);
                
                console.log(`Initialized ${document.querySelectorAll('.reusable-dropdown').length} reusable dropdowns.`);
            };

            // Expose the init function to be called on page load
            return { init };
        })();
        
        // Ensure the code runs after the DOM is fully loaded
        document.addEventListener('DOMContentLoaded', DropdownController.init);