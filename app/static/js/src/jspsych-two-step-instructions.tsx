/**
* jspsych-pit-instructions
* Sam Zorowitz, Branson Byers, Gili Karni
*
* plugin for running the instructions for the two step task
* */

/* eslint-disable max-len */

import type {jsPsychType} from '../../lib/jspsych-6.3.1/jspsych';
declare var jsPsych: jsPsychType;

export interface TwoStepInstructions {
    pages: string[];
    aliens: [string, string, string, string] | null;
    planets: [string, string] | null;
    add_single_rocket_1: boolean[] | null;
    add_single_rocket_2: boolean[] | null;
    add_planets: (boolean|number[])[] | null;
    add_aliens: (boolean|number[])[] | null;
    add_diamonds: boolean[] | null;
    add_rocks: boolean[] | null;
    add_rockets: (boolean|number[])[] | null;
    add_arrow_left: boolean[] | null;
    add_arrow_right: boolean[] | null;
    add_solar_storm: boolean[] | null;
    rocket_colors: [string, string];
    diamonds_offset: ([number, number] | boolean)[] | null; 
    rocks_offset: ([number, number] | boolean)[] | null;
    key_forward: string;
    key_backward: string;
}

interface KeyboardResponse {
    rt: number;
    key: string;
}

jsPsych.plugins['two-step-instructions'] = (() => {
    const plugin = { info: {}, trial: {} };

    plugin.info = {
        name: 'two-step-instructions',
        description: '',
        parameters: {
            pages: {
                type: jsPsych.plugins.parameterType.HTML_STRING,
                pretty_name: 'Pages',
                array: true,
                description: 'Each element of the array is the content for a single page.',
            },
            aliens: {
                type: jsPsych.plugins.parameterType.HTML_STRING,
                array: true,
                pretty_name: 'Aliens',
                default: null,
                description: 'Paths to alien images',
            },
            planets: {
                type: jsPsych.plugins.parameterType.HTML_STRING,
                array: true,
                pretty_name: 'Planets',
                default: null,
                description: 'Paths to alien images',
            },
            add_single_rocket_1: {
                type: jsPsych.plugins.parameterType.BOOL,
                pretty_name: 'Do or do not draw one rocket?',
                array: true,
                default: null,
                description: 'Decides if one rocket appears on this instructions slide.',
            },
            add_single_rocket_2: {
                type: jsPsych.plugins.parameterType.BOOL,
                pretty_name: 'Do or do not draw second rocket?',
                array: true,
                default: null,
                description: 'Decides if second rocket appears on this instructions slide.',
            },
            add_planets: {
                type: jsPsych.plugins.parameterType.BOOL,
                pretty_name: 'Do or do not draw planets?',
                array: true,
                default: null,
                description: 'Decides if planets appear on this instructions slide.',
            },
            add_aliens: {
                type: jsPsych.plugins.parameterType.OBJECT,
                pretty_name: 'Do or do not draw aliens?',
                array: true,
                default: null,
                description: 'Decides if aliens appear on this instructions slide. Can also be an array of which aliens to draw, 0-3',
            },
            add_diamonds: {
                type: jsPsych.plugins.parameterType.BOOL,
                pretty_name: 'Do or do not draw diamonds?',
                array: true,
                default: null,
                description: 'Decides if diamonds appear on this instructions slide.',
            },
            add_rocks: {
                type: jsPsych.plugins.parameterType.BOOL,
                pretty_name: 'Do or do not draw rocks?',
                array: true,
                default: null,
                description: 'Decides if rocks appear on this instructions slide.',
            },
            add_rockets: {
                type: jsPsych.plugins.parameterType.BOOL,
                pretty_name: 'Show the rockets. ',
                array: true,
                default: null,
                description: 'Decides if the rockets appear on this instructions slide.',
            },
            add_arrow_left: {
                type: jsPsych.plugins.parameterType.BOOL,
                pretty_name: 'Show the left arrow. ',
                array: true,
                default: null,
                description: 'Decides if the left arrow appears on this instructions slide.',
            },
            add_arrow_right: {
                type: jsPsych.plugins.parameterType.BOOL,
                pretty_name: 'Show the right arrow. ',
                array: true,
                default: null,
                description: 'Decides if the right arrow appears on this instructions slide.',
            },
            add_solar_storm: {
                type: jsPsych.plugins.parameterType.BOOL,
                pretty_name: 'Show the solar storm. ',
                array: true,
                default: null,
                description: 'Decides if the solar storm appears on this instructions slide.',
            },
            rocket_colors: {
                type: jsPsych.plugins.parameterType.HTML_STRING,
                array: true,
                default: ['#a75248', '#486ea7'],
                pretty_name: 'Rocket colors',
                description: 'Colors of the state 1 left/right rockets (red, blue, green, purple)',
            },
            diamonds_offset: {
                type: jsPsych.plugins.parameterType.OBJECT,
                array: true,
                default: null,
                pretty_name: 'Diamonds offset',
                description: 'Offset of the diamonds from the center of the screen',
            },
            rocks_offset: {
                type: jsPsych.plugins.parameterType.OBJECT,
                array: true,
                default: null,
                pretty_name: 'Rocks offset',
                description: 'Offset of the rocks from the center of the screen',
            },
            key_forward: {
                type: jsPsych.plugins.parameterType.KEY,
                pretty_name: 'Key forward',
                default: 'ArrowRight',
                description: 'The key the subject can press in order to advance to the next page.',
            },
            key_backward: {
                type: jsPsych.plugins.parameterType.KEY,
                pretty_name: 'Key backward',
                default: 'ArrowLeft',
                description: 'The key that the subject can press to return to the previous page.',
            },
        },
    };

    // async function that waits for an element to be rendered
    const getElement = async (selector: string): Promise<HTMLElement> => {
        while ( document.querySelector(selector) === null) {
        await new Promise( resolve => requestAnimationFrame(resolve) )
        }
        return document.querySelector(selector) as HTMLElement; 
    };

    plugin.trial = async (display_element: Element, trial: TwoStepInstructions) => {
        // ---------------------------------------//
        // Section 1: Define HTML.
        // ---------------------------------------//

        // Define CSS styling.
        let new_html = '';
        new_html += `<style>
    body {
      height: 100vh;
      max-height: 100vh;
      overflow: hidden;
      position: fixed;
    }
    .jspsych-content-wrapper {
      background: #606060;
      z-index: -1;
    }
    .jspsych-instructions-nav {
      position: absolute;
      bottom: 0%;
      left: 50%;
      -webkit-transform: translate(-50%, 0%);
      transform: translate(-50%, 0%);
      padding: 10px 0px;
    }
    .jspsych-instructions-nav .jspsych-btn {
      padding: 4px 12px;
      font-size: 15px;
    }
    .jspsych-instructions-nav .jspsych-btn:focus {
      outline: none;
    }
    .instructions-box {
      position: absolute;
      bottom: calc(0.80 * var(--height));
      left: 50%;
      transform: translate(-50%, 0);
      width: 600px;
      height: 150px;
      background: white;
      border: 2px solid grey;
      border-radius: 12px;
    }
    .instructions {
      position: absolute;
      top: 50%;
      left: 50%;
      -webkit-transform: translate(-50%, -50%);
      transform: translate(-50%, -50%);
      width: 95%;
    }
    .instructions p {
      font-size: 17px;
      line-height: 1.5em;
      margin-block-start: 0.5em;
      margin-block-end: 0.5em;
    }
    .alien[state='instructions'] {
      bottom: 10%;
      width: calc(0.23 * var(--width));
      -webkit-transform: translateX(-50%);
      transform: translateX(-50%);
    }
    .alien[state='instructions'][side='0'] {
      left: calc(50% - 0.45 * var(--width));
    }
    .alien[state='instructions'][side='1'] {
      left: calc(50% - 0.18 * var(--width));
    }
    .alien[state='instructions'][side='2'] {
      left: calc(50% + 0.18 * var(--width));
    }
    .alien[state='instructions'][side='3'] {
      left: calc(50% + 0.45 * var(--width));
    }
    .rocket[state='instructions'] {
        left: 47%;
        bottom: calc(5% + 0.33 * var(--width));
    }


    .diamond[state='instructions'], .rock[state='instructions'] {
      display: inherit;
      width: calc(0.20 * var(--width));
      height: calc(0.20 * var(--width));
      left: 50%;
      bottom: 30%;
      -webkit-transform: translate(-50%, 50%);
      transform: translate(-50%, 50%);
    }
    </style>`;

        // Start two-step wrapper.
        new_html += '<div class="two-step-container">';

        // Draw sky & stars
        new_html += '<div class="landscape-sky" state="1"><div class="stars"></div>';

        // Finish sky.
        new_html += '</div>';

        // Draw ground.
        new_html += '<div class="landscape-ground" state="1"></div>';

        // Draw rockets.
        new_html += '<div id="rockets">';
        for (let i = 0; i < 2; i += 1) {
            new_html += `<div id="rocket${i}">`;
            new_html += `<div class="tower" side="${i}"><div class="arm"></div></div>`;
            new_html += `<div class="platform" side="${i}"></div>`;
            new_html += `<div class="rocket" state="1" side="${i}">`;
            new_html += '<div class="rocket-body">';
            new_html += `<div class="rocket-window" style="background: ${trial.rocket_colors[i]}"></div>`;
            new_html += '<div class="rocket-studs"></div>';
            new_html += `<div class="rocket-fin" side="0" style="background: ${trial.rocket_colors[i]}"></div>`;
            new_html += `<div class="rocket-fin" side="1" style="background: ${trial.rocket_colors[i]}"></div>`;
            new_html += `<div class="rocket-fire" id="fire-${i}"></div>`;
            new_html += '</div></div></div>';
        }
        new_html += '</div>';

        // Draw single rocket.
        new_html += '<div class="single-rocket" id="single-rocket-1">';
        new_html += `<div class="rocket" state="instructions">`;
        new_html += '<div class="rocket-body">';
        new_html += `<div class="rocket-window" style="background: ${trial.rocket_colors[0]}"></div>`;
        new_html += '<div class="rocket-studs"></div>';
        new_html += `<div class="rocket-fin" side="0" style="background: ${trial.rocket_colors[0]}"></div>`;
        new_html += `<div class="rocket-fin" side="1" style="background: ${trial.rocket_colors[0]}"></div>`;
        new_html += `<div class="rocket-fire" id="fire-0"></div>`;
        new_html += '</div></div>';
        new_html += '</div>';

        // Draw second single rocket.
        new_html += '<div class="single-rocket" id="single-rocket-2">';
        new_html += `<div class="rocket" state="instructions">`;
        new_html += '<div class="rocket-body">';
        new_html += `<div class="rocket-window" style="background: ${trial.rocket_colors[1]}"></div>`;
        new_html += '<div class="rocket-studs"></div>';
        new_html += `<div class="rocket-fin" side="0" style="background: ${trial.rocket_colors[1]}"></div>`;
        new_html += `<div class="rocket-fin" side="1" style="background: ${trial.rocket_colors[1]}"></div>`;
        new_html += `<div class="rocket-fire" id="fire-0"></div>`;
        new_html += '</div></div>';
        new_html += '</div>';


        // Draw flight arrow
        new_html += '<div class="flight-arrow" id="flight-arrow-left" style="display: none;">';
        new_html += `<img src="../static/img/arrow.svg"></img>`;
        new_html += '</div>';
        new_html += '<div class="flight-arrow" id="flight-arrow-right" style="display: none;">';
        new_html += `<img src="../static/img/arrow.svg"></img>`;
        new_html += '</div>';


        // Draw two planets.
        new_html += '<div id="planets">';
        for (let i = 0; i < 2; i += 1) {
            new_html += `<div id="planet${i}" class="planet" state="instructions" side="${i}">`;
            if (trial.planets !== null) {
                new_html += `<img src="${trial.planets[i]}"></img>`;
            }
            new_html += '</div>';
        }
        new_html += '</div>';

        // Draw solar storm.
        new_html += '<div id="solar-storm">';
        new_html += '<img src="../static/img/solar-storm.svg"></img>';
        new_html += '</div>';

        // Draw four aliens.
        new_html += '<div id="aliens">';
        for (let i = 0; i < 4; i += 1) {
            new_html += `<div id="alien${i}" class="alien" state="instructions" side="${i}">`;
            if (trial.aliens !== null) {
                new_html += `<img src="${trial.aliens[i]}"></img>`;
            }
            new_html += '</div>';
        }
        new_html += '</div>';

        // Draw diamonds.
        new_html += '<div class="diamond" id="diamond" state="instructions"></div>';

        // Draw rocks.
        new_html += '<div class="rock" id="rock" state="instructions"></div>';

        // Draw instructions
        new_html += '<div class="instructions-box"><div class="instructions"></div></div>';

        // Draw buttons
        new_html += '<div class="jspsych-instructions-nav">';
        new_html += '<button id="jspsych-instructions-back" class="jspsych-btn" style="position: absolute; left: 45%; bottom: 8%; -webkit-transform: translateX(-100%); transform: translateX(-100%)">&lt; Prev</button>';
        new_html += '<button id="jspsych-instructions-next" class="jspsych-btn" style="position: absolute; left: 55%; bottom: 8%; -webkit-transform: translateX(0%); transform: translateX(0%)">Next &gt;</button>';
        new_html += '</div>';

        // Close
        new_html += '</div>';
        display_element.innerHTML = new_html;

        const instructions = await getElement('.instructions');
        const instructions_back = await getElement('#jspsych-instructions-back') as HTMLButtonElement;
        const instructions_next = await getElement('#jspsych-instructions-next') as HTMLButtonElement;;
        const single_rocket_1 = await getElement('#single-rocket-1');
        const single_rocket_2 = await getElement('#single-rocket-2');
        const planets = await getElement('#planets');
        const planet0 = await getElement('#planet0');
        const planet1 = await getElement('#planet1');
        const planet_children = [planet0, planet1];
        const aliens = await getElement('#aliens');
        const alien0 = await getElement('#alien0');
        const alien1 = await getElement('#alien1');
        const alien2 = await getElement('#alien2');
        const alien3 = await getElement('#alien3');
        const alien_children = [alien0, alien1, alien2, alien3];
        const diamond = await getElement('#diamond');
        const rock = await getElement('#rock');
        const rockets = await getElement('#rockets');
        const rocket0 = await getElement('#rocket0');
        const rocket1 = await getElement('#rocket1');
        const rocket_children = [rocket0, rocket1];
        const flight_arrow_left = await getElement('#flight-arrow-left');
        const flight_arrow_right = await getElement('#flight-arrow-right');
        const solar_storm = await getElement('#solar-storm');

        // ---------------------------------------//
        // Section 2: Response handling.
        // ---------------------------------------//

        // Initialize variables.
        let current_page = 0;
        const view_history: {page_index: number, viewing_time: number }[] = [];
        const start_time = performance.now();
        let last_page_update_time = start_time;

        let keyboard_listener = {};

        function endTrial() {
            jsPsych.pluginAPI.cancelKeyboardResponse(keyboard_listener);

            display_element.innerHTML = '';

            const trial_data = {
                view_history: JSON.stringify(view_history),
                rt: performance.now() - start_time,
            };

            jsPsych.finishTrial(trial_data);
        }

        function add_current_page_to_view_history() {
            const current_time = performance.now();

            const page_view_time = current_time - last_page_update_time;

            view_history.push({
                page_index: current_page,
                viewing_time: page_view_time,
            });

            last_page_update_time = current_time;
        }

        // let show_current_page;

        function next() {
            add_current_page_to_view_history();

            current_page += 1;

            // if done, finish up...
            if (current_page >= trial.pages.length) {
                endTrial();
            } else {
                show_current_page();
            }
        }

        function back() {
            add_current_page_to_view_history();

            current_page -= 1;

            show_current_page();
        }

        // Initialize event listeners.
        function btnNextListener(evt: any) {
            instructions_back.removeEventListener('click', btnBackListener);
            instructions_next.removeEventListener('click', btnNextListener);
            next();
        }

        function btnBackListener(evt: any) {
            instructions_back.removeEventListener('click', btnBackListener);
            instructions_next.removeEventListener('click', btnNextListener);
            back();
        }

        const showAllAliens = () => {
            for (let i = 0; i < 4; i += 1) {
                alien_children[i].style.display = 'block';
            }
        }

        function getPageEntry<T>(x: T[] | null): T | boolean {
            if (x !== null && x.length > current_page) {
                return x[current_page];
            }
            return false;
        } 

        function identity<Type>(arg: Type): Type {
            return arg;
        }

        // Display current page.
        const show_current_page = () => {
            // Define base HTML.
            // display_element.innerHTML = new_html;

            // Update instructions text.
            instructions.innerHTML = `<p>${trial.pages[current_page]}</p>`;

            // Update prev button
            if (current_page !== 0) {
                instructions_back.disabled = false;
                instructions_back.addEventListener('click', btnBackListener);
            } else {
                instructions_back.disabled = true;
            }

            // Update next button
            instructions_next.addEventListener('click', btnNextListener);

            if (getPageEntry(trial.add_single_rocket_1)) {
                single_rocket_1.style.display = 'block';
            } else {
                single_rocket_1.style.display = 'none';
            }

            if (getPageEntry(trial.add_single_rocket_2)) {
                single_rocket_2.style.display = 'block';
            } else {
                single_rocket_2.style.display = 'none';
            }

            const add_planets = getPageEntry(trial.add_planets);
            if (add_planets === false) {
                planets.style.display = 'none';
            } else if (add_planets === true) {
                    planet_children[0].style.display = 'block';
                    planet_children[1].style.display = 'block';
                planets.style.display = 'block';
            } else {
                for (let i = 0; i < 2; i += 1) {
                    if (add_planets.includes(i)) {
                        planet_children[i].style.display = 'block';
                    } else {
                        planet_children[i].style.display = 'none';
                    }
                }
                planets.style.display = 'block';
            }

            const add_aliens = getPageEntry(trial.add_aliens);
            if (add_aliens === false) {
                aliens.style.display = 'none';
            } else if (add_aliens === true) {
                showAllAliens();
                aliens.style.display = 'block';
            } else {
                for (let i = 0; i < 4; i += 1) {
                    if (add_aliens.includes(i)) {
                        alien_children[i].style.display = 'block';
                    } else {
                        alien_children[i].style.display = 'none';
                    }
                }
                aliens.style.display = 'block';
            }

            if (getPageEntry(trial.add_diamonds)) {
                diamond.style.display = 'block';
            } else {
                diamond.style.display = 'none';
            }

            const diamonds_offset = getPageEntry(trial.diamonds_offset);
            if (Array.isArray(diamonds_offset)) {
                diamond.style.left = `calc(50% + ${diamonds_offset[0]}%)`;
                diamond.style.top = `calc(30% + ${diamonds_offset[1]}%)`;
            } else {
                diamond.style.left = '50%';
                diamond.style.top = '30%';
            }

            if (getPageEntry(trial.add_rocks)) {
                rock.style.display = 'block';
            } else {
                rock.style.display = 'none';
            }

            const rocks_offset = getPageEntry(trial.rocks_offset);
            if (Array.isArray(rocks_offset)) {
                rock.style.left = `calc(50% + ${rocks_offset[0]}%)`;
                rock.style.top = `calc(30% + ${rocks_offset[1]}%)`;
            } else {
                rock.style.left = '50%';
                rock.style.top = '30%';
            }

            const add_rockets = getPageEntry(trial.add_rockets);
            if (add_rockets === false) {
                rockets.style.display = 'none';
            } else if (add_rockets === true) {
                    rocket_children[0].style.display = 'block';
                    rocket_children[1].style.display = 'block';
                rockets.style.display = 'block';
            } else {
                for (let i = 0; i < 2; i += 1) {
                    if (add_rockets.includes(i)) {
                        rocket_children[i].style.display = 'block';
                    } else {
                        rocket_children[i].style.display = 'none';
                    }
                }
                rockets.style.display = 'block';
            }

            if (getPageEntry(trial.add_arrow_left)) {
                flight_arrow_left.style.display = 'block';
            } else {
                flight_arrow_left.style.display = 'none';
            }

            if (getPageEntry(trial.add_arrow_right)) {
                flight_arrow_right.style.display = 'block';
            } else {
                flight_arrow_right.style.display = 'none';
            }

            if (getPageEntry(trial.add_solar_storm)) {
                solar_storm.style.display = 'block';
            } else {
                solar_storm.style.display = 'none';
            }
        };

        const after_response = (info: KeyboardResponse) => {
            // have to reinitialize this instead of letting it persist to prevent accidental skips of pages by holding down keys too long
            keyboard_listener = jsPsych.pluginAPI.getKeyboardResponse({
                callback_function: after_response,
                valid_responses: [trial.key_forward, trial.key_backward],
                rt_method: 'performance',
                persist: false,
                allow_held_key: false,
            });
            // check if key is forwards or backwards and update page
            if (jsPsych.pluginAPI.compareKeys(info.key, trial.key_backward)) {
                if (current_page !== 0) {
                    back();
                }
            }

            if (jsPsych.pluginAPI.compareKeys(info.key, trial.key_forward)) {
                next();
            }
        };

        show_current_page();

        keyboard_listener = jsPsych.pluginAPI.getKeyboardResponse({
            callback_function: after_response,
            valid_responses: [trial.key_forward, trial.key_backward],
            rt_method: 'performance',
            persist: false,
        });
    };

    return plugin;
})();
