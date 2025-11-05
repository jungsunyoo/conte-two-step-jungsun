/* eslint-disable max-len */
/* eslint-disable spaced-comment */
/**
* jspsych-two-step
* Sam Zorowitz, Branson Byers, Gili Karni
*
* Plug-in to run two-step task trial
**/

import type {jsPsychType} from '../../lib/jspsych-6.3.1/jspsych';
declare var jsPsych: jsPsychType;

export interface TwoStepTrial {
    transition: number;
    outcomes: [number, number, number, number];
    rocket_colors: [string, string];
    planet_colors: [string, string];
    planet_colors_rare: [string, string] | null;
    ground_textures: [string, string] | null;
    ground_textures_rare: [string, string] | null;
    aliens: [string, string, string, string];
    aliens_rare: [string, string, string, string] | null;
    planets: [string, string] | null;
    randomize_s1: boolean;
    randomize_s2: boolean;
    valid_responses_s1: string[];
    valid_responses_s2: string[];
    choice_duration: number | null;
    feedback_duration: number;
    animation: boolean;
    show_transition: boolean;
    warn_above_threshold: boolean;
    rocket_instructions: string | null;
    alien_instructions: string | null;
    feedback_text: string | null;
    trial_id_type: string | null;
}

export interface TwoStepData {
    state_1_key: number | null;
    state_1_choice: number | null;
    state_1_rt: number | null;
    state_2: number | null;
    state_2_key: number | null;
    state_2_choice: number | null;
    state_2_rt: number | null;
    outcome: number | null;
    timeout: boolean;
}

interface KeyboardResponse {
    rt: number;
    key: string;
}

jsPsych.plugins['two-step-trial'] = (() => {
    const plugin = { info: {}, trial: {} };

    plugin.info = {
        name: 'two-step-trial',
        description: '',
        parameters: {
            transition: {
                type: jsPsych.plugins.parameterType.INT,
                pretty_name: 'Transition',
                description: 'State transition (common = 1, uncommon = 0).',
            },
            outcomes: {
                type: jsPsych.plugins.parameterType.INT,
                array: true,
                pretty_name: 'Outcomes',
                description: 'Reward outcome for each bandit (reward = 1, no reward = 0).',
            },
            rocket_colors: {
                type: jsPsych.plugins.parameterType.HTML_STRING,
                array: true,
                pretty_name: 'Rocket colors',
                description: 'Colors of the state 1 left/right rockets.',
            },
            planet_colors: {
                type: jsPsych.plugins.parameterType.HTML_STRING,
                array: true,
                pretty_name: 'Planet colors',
                description: 'Colors of the state 2 planets.',
            },
            planet_colors_rare: {
                type: jsPsych.plugins.parameterType.HTML_STRING,
                array: true,
                default: null,
                pretty_name: 'Planet colors for rare transitions (defaults to common)',
                description: 'Colors of the state 2 planets.',
            },
            aliens: {
                type: jsPsych.plugins.parameterType.HTML_STRING,
                array: true,
                pretty_name: 'Aliens',
                description: 'Paths to alien images (length 4 array).',
            },
            aliens_rare: {
                type: jsPsych.plugins.parameterType.HTML_STRING,
                array: true,
                default: null,
                pretty_name: 'Aliens for rare transitions (defaults to common)',
                description: 'Paths to alien images (length 4 array).',
            },
            planets: {
                type: jsPsych.plugins.parameterType.HTML_STRING,
                array: true,
                default: null,
                pretty_name: 'planets',
                description: 'Paths to planet images (length 2 array).',
            },
            ground_textures: {
                type: jsPsych.plugins.parameterType.HTML_STRING,
                array: true,
                default: null,
                pretty_name: 'Ground textures',
                description: 'Paths to ground textures (length 2 array).',
            },
            ground_textures_rare: {
                type: jsPsych.plugins.parameterType.HTML_STRING,
                array: true,
                default: null,
                pretty_name: 'Ground textures for rare transitions (defaults to common)',
                description: 'Paths to ground textures (length 2 array).',
            },
            randomize_s1: {
                type: jsPsych.plugins.parameterType.BOOL,
                pretty_name: 'Randomize (state 1)',
                default: true,
                description: 'Randomize left/right positions of state 1 rockets.',
            },
            randomize_s2: {
                type: jsPsych.plugins.parameterType.BOOL,
                pretty_name: 'Randomize (state 2)',
                default: true,
                description: 'Randomize left/right positions of state 2 aliens.',
            },
            valid_responses_s1: {
                type: jsPsych.plugins.parameterType.KEY,
                array: true,
                pretty_name: 'Valid responses',
                default: ['arrowleft', 'arrowright'],
                description: 'The keys the subject is allowed to press to respond during the first state.',
            },
            valid_responses_s2: {
                type: jsPsych.plugins.parameterType.KEY,
                array: true,
                pretty_name: 'Valid responses',
                default: ['arrowleft', 'arrowright'],
                description: 'The keys the subject is allowed to press to respond during the second state.',
            },
            choice_duration: {
                type: jsPsych.plugins.parameterType.INT,
                pretty_name: 'Choice duration',
                default: null,
                description: 'How long to listen for responses before trial ends.',
            },
            feedback_duration: {
                type: jsPsych.plugins.parameterType.INT,
                pretty_name: 'Trial duration',
                default: 1000,
                description: 'How long to show feedback before it ends.',
            },
            animation: {
                type: jsPsych.plugins.parameterType.BOOL,
                pretty_name: 'Animation',
                default: true,
                description: 'Display animations during trial (true / false).',
            },
            show_transition: {
                type: jsPsych.plugins.parameterType.BOOL,
                pretty_name: 'Show Transition',
                default: false,
                description: 'Display the rocket transition during trial (true / false).',
            },
            rocket_instructions: {
                type: jsPsych.plugins.parameterType.HTML_STRING,
                pretty_name: 'Rocket instructions',
                default: null,
                description: 'Instructions to display when the rockets are shown.',
            },
            alien_instructions: {
                type: jsPsych.plugins.parameterType.HTML_STRING,
                pretty_name: 'Alien instructions',
                default: null,
                description: 'Instructions to display when the aliens are shown.',
            },
            feedback_text: {
                type: jsPsych.plugins.parameterType.HTML_STRING,
                pretty_name: 'Text to show alongside outcomes',
                default: null,
                description: 'Instructions to display when the outcome is shown.',
            },
            warn_above_threshold: {
                type: jsPsych.plugins.parameterType.BOOL,
                pretty_name: 'Warn timeouts above threshold',
                default: false,
                description: 'Whether to show that subjects will fail with more timeouts',
            },
            trial_id_type: {
                type: jsPsych.plugins.parameterType.STRING,
                pretty_name: 'Trial ID (label in saved data)',
                default: null,
                description: 'Identifier for the trial batch in the saved data',
            },
        },
    };

    // Wait for an animation to end
    const waitForAnimation = (el: Element) => new Promise<void>((resolve) => {
        const animationEnded = () => {
            el.removeEventListener('animationend', animationEnded);
            resolve();
        };
        el.addEventListener('animationend', animationEnded);
    });
    function sleep(ms: number) {
        return new Promise((resolve) => jsPsych.pluginAPI.setTimeout(resolve, ms));
    }
    // async function that waits for an element to be rendered
    const getElement = async (selector: string): Promise<HTMLElement> => {
        while ( document.querySelector(selector) === null) {
        await new Promise( resolve => requestAnimationFrame(resolve) )
        }
        return document.querySelector(selector) as HTMLElement; 
    };

    const fade_in = (elem: HTMLElement) => {
        elem.classList.add('fade_in');
        elem.classList.remove('fade_out');
        elem.classList.remove('partial_fade_out');
        elem.style.visibility = 'visible';
        return waitForAnimation(elem);
    };
    const fade_out = (elem: HTMLElement) => {
        elem.classList.add('fade_out');
        elem.classList.remove('fade_in');
        return waitForAnimation(elem);
    };
    const partial_fade_out = (elem: HTMLElement) => {
        elem.classList.add('partial_fade_out');
        elem.classList.remove('fade_out');
        elem.classList.remove('fade_in');
        return waitForAnimation(elem);
    };
    const hide = (elem: HTMLElement) => {
        elem.style.visibility = 'hidden';
        elem.classList.remove('fade_in');
    };
    const show = (elem: HTMLElement) => {
        elem.style.visibility = 'visible';
        elem.classList.remove('fade_out');
        elem.classList.remove('partial_fade_out');
    };

    plugin.trial = async (display_element: Element, trial: TwoStepTrial) => {
        //---------------------------------------//
        // Section 1: Define HTML.
        //---------------------------------------//

        // Initialize HTML.
        let new_html = '';

        // Insert CSS (window animation).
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
    </style>`;

        // Open two-step container.
        new_html += '<div class="two-step-container">';

        // Draw sky & stars.
        new_html += '<div class="landscape-sky" state="1">';
        new_html += '<div class="stars"></div>';
        new_html += '</div>';

        // Draw ground.
        new_html += '<div class="landscape-ground" state="1">';
        new_html += `<div class="landscape-ground-bg"></div>`;
        new_html += `<div class="landscape-ground-bg-dummy-1" style="visibility: hidden"></div>`;
        new_html += `<div class="landscape-ground-bg-dummy-2" style="visibility: hidden"></div>`;
        new_html += `<div class="landscape-ground-bg-dummy-3" style="visibility: hidden"></div>`;
        new_html += `<div class="landscape-ground-bg-dummy-4" style="visibility: hidden"></div>`;
        new_html += '</div>';

        // Define mapping of rockets to sides.
        let state_1_ids = [0, 1];
        if (trial.randomize_s1) { state_1_ids = jsPsych.randomization.shuffle(state_1_ids); }

        // Draw rockets
        state_1_ids.forEach((j, i) => {
            new_html += `<div class="tower" id="tower-${i}" side="${i}"><div class="arm"></div></div>`;
            new_html += `<div class="platform" id="platform-${i}" side="${i}"></div>`;
            new_html += `<div class="rocket" id="rocket-${i}" state="1" side="${i}">`;
            new_html += '<div class="rocket-body">';
            new_html += `<div class="rocket-window" style="background: ${trial.rocket_colors[j]}"></div>`;
            new_html += '<div class="rocket-studs"></div>';
            new_html += `<div class="rocket-fin" side="0" style="background: ${trial.rocket_colors[j]}"></div>`;
            new_html += `<div class="rocket-fin" side="1" style="background: ${trial.rocket_colors[j]}"></div>`;
            new_html += `<div class="rocket-fire" id="fire-${i}"></div>`;
            new_html += '</div></div>';
        });

        // Draw planets
        [0, 1].forEach((j, i) => {
            new_html += `<div class="planet" id="planet-${i}" state="task" side="${i}" style="visibility: hidden">`;
                if (trial.planets !== null) {
                    new_html += `<img id="planet-${i}-img" src="${trial.planets[i]}"></img>`;
                }
                new_html += '</div>';
            });

        // Draw solar-storm
        new_html += `<div class="solar-storm" id="solar-storm-left" side="left" style="visibility: hidden">`;
        new_html += `<img id="solar-storm-left-img" src="../static/img/solar-storm.svg"></img>`;
        new_html += '</div>';
        new_html += `<div class="solar-storm" id="solar-storm-right" side="right" style="visibility: hidden">`;
        new_html += `<img id="solar-storm-right-img" src="../static/img/solar-storm.svg"></img>`;
        new_html += '</div>';

        // Draw flight arrow
        new_html += '<div class="flight-arrow" id="flight-arrow-left" style="visibility: hidden">';
        new_html += `<img src="../static/img/arrow.svg"></img>`;
        new_html += '</div>';
        new_html += '<div class="flight-arrow" id="flight-arrow-right" style="visibility: hidden">';
        new_html += `<img src="../static/img/arrow.svg"></img>`;
        new_html += '</div>';

        // Draw instructions
        new_html += '<div class="instructions-box" style="visibility: hidden;"><div class="instructions"></div></div>';

        // Define mapping of aliens to sides.
        let state_2_ids = [0, 1];
        if (trial.randomize_s2) { state_2_ids = jsPsych.randomization.shuffle(state_2_ids); }

        // Draw aliens
        state_2_ids.forEach((j, i) => {
            new_html += `<div class="alien" id="alien-${i}" state="1" side="${i}">`;
            new_html += `<img id="alien-${i}-img"></img>`;
            new_html += '</div>';
            new_html += `<div class="diamond" id="diamond-${i}" state="1" side="${i}"></div>`;
            new_html += `<div class="rock" id="rock-${i}" state="1" side="${i}"></div>`;
        });

        // Close wrapper.
        new_html += '</div>';

        // Draw HTML.
        display_element.innerHTML = new_html;

        const diamond_0 = await getElement('#diamond-0');
        const diamond_1 = await getElement('#diamond-1');
        const rock_0 = await getElement('#rock-0');
        const rock_1 = await getElement('#rock-1');
        const diamonds = [diamond_0, diamond_1];
        const rocks = [rock_0, rock_1];

        // const container = await getElement('.two-step-container');
        const landscape_sky = await getElement('.landscape-sky');
        const landscape_ground = await getElement('.landscape-ground');
        const landscape_ground_bg = await getElement('.landscape-ground-bg');
        const landscape_ground_bg_dummy_1 = await getElement('.landscape-ground-bg-dummy-1');
        const landscape_ground_bg_dummy_2 = await getElement('.landscape-ground-bg-dummy-2');
        const landscape_ground_bg_dummy_3 = await getElement('.landscape-ground-bg-dummy-3');
        const landscape_ground_bg_dummy_4 = await getElement('.landscape-ground-bg-dummy-4');
        const tower_0 = await getElement('#tower-0');
        const tower_1 = await getElement('#tower-1');
        const platform_0 = await getElement('#platform-0');
        const platform_1 = await getElement('#platform-1');
        const rocket_0 = await getElement('#rocket-0');
        const rocket_1 = await getElement('#rocket-1');
        const fire_0 = await getElement('#fire-0');
        const fire_1 = await getElement('#fire-1');
        const alien_0 = await getElement('#alien-0');
        const alien_1 = await getElement('#alien-1');
        const alien_0_img = await getElement('#alien-0-img');
        const alien_1_img = await getElement('#alien-1-img');
        const aliens = [alien_0_img, alien_1_img];
        const rockets = [rocket_0, rocket_1];
        const fires = [fire_0, fire_1];
        const planet_0 = await getElement('#planet-0');
        const planet_1 = await getElement('#planet-1');
        const planets = [planet_0, planet_1];
        const flight_arrow_left = await getElement('#flight-arrow-left');
        const flight_arrow_right = await getElement('#flight-arrow-right');
        const solar_storm_left = await getElement('#solar-storm-left');
        const solar_storm_right = await getElement('#solar-storm-right');
        const instructions_box = await getElement('.instructions-box');
        const instructions = await getElement('.instructions');

        //---------------------------------------//
        // Section 2: Response handling.
        //---------------------------------------//

        // confirm screen resolution
        const screen_resolution = [window.innerWidth, window.innerHeight];
        let minimum_resolution = 1;
        if (screen_resolution[0] < 540 || screen_resolution[1] < 400) {
            minimum_resolution = 0;
        }

        // Preallocate space
        const response:TwoStepData = {
            state_1_key: null,
            state_1_choice: null,
            state_1_rt: null,
            state_2: null,
            state_2_key: null,
            state_2_choice: null,
            state_2_rt: null,
            outcome: null,
            timeout: false,
        };

        let keyboardListener = {};

        // function to end trial
        const end_trial = () => {
            // kill any remaining setTimeout handlers
            jsPsych.pluginAPI.clearAllTimeouts();

            // kill keyboard listeners
            if (typeof keyboardListener !== 'undefined') {
                jsPsych.pluginAPI.cancelKeyboardResponse(keyboardListener);
            }

            // gather the data to store for the trial
            const trial_data = {
                state_1_ids,
                state_1_key: response.state_1_key,
                state_1_choice: response.state_1_choice,
                state_1_rt: response.state_1_rt,
                transition: trial.transition,
                state: response.state_2,
                state_2_ids,
                state_2_key: response.state_2_key,
                state_2_choice: response.state_2_choice,
                state_2_rt: response.state_2_rt,
                outcome: response.outcome,
                timeout: response.timeout,
                rocket_colors: trial.rocket_colors,
                planet_colors: trial.planet_colors,
                trial_id_type: trial.trial_id_type,
                screen_resolution,
                minimum_resolution,
            };

            // clear the display
            display_element.innerHTML = '';

            // move on to the next trial
            jsPsych.finishTrial(trial_data);
        };

        // function to handle missed responses
        const missed_response = () => {
            // Kill all setTimeout handlers.
            jsPsych.pluginAPI.clearAllTimeouts();
            jsPsych.pluginAPI.cancelAllKeyboardResponses();

            // Display warning message.
            response.timeout = true;
            if (trial.warn_above_threshold) {
                const msg = `
                <p style="font-size: 20px; line-height: 1.5em">You did not respond within the allotted time.
                Please pay more attention on the next trial.
                <br><br><b>WARNING:</b> You have already missed a number of trials and are close to being rejected! If you a few more trials, we will have to end the experiment early and reject your work.`;
                display_element.innerHTML = msg;
                jsPsych.pluginAPI.setTimeout(end_trial, 10000);
            } else {
                const msg = `
                <p style="font-size: 20px; line-height: 1.5em">You did not respond within the allotted time.
                Please pay more attention on the next trial.
                <br><br><b>Warning:</b> If you miss too many trials, we may end the experiment early and reject your work.`;
                display_element.innerHTML = msg;
                jsPsych.pluginAPI.setTimeout(end_trial, 5000);
            }
        };

        // function to present second state feedback.
        const state_2_feedback = (side: number, outcome: number) => {
            if (outcome === 1) {
                diamonds[side].setAttribute('status', 'chosen');
                if (trial.feedback_text !== null) {
                    instructions.innerHTML = trial.feedback_text;
                    show(instructions_box);
                } else {
                    hide(instructions_box);
                }
            } else {
                rocks[side].setAttribute('status', 'chosen');
                if (trial.feedback_text !== null) {
                    instructions.innerHTML = trial.feedback_text;
                    show(instructions_box);
                } else {
                    hide(instructions_box);
                }
            }
        };

        // function to handle responses by the subject
        const after_second_response = async (info: KeyboardResponse) => {
            // Kill all setTimeout handlers.
            jsPsych.pluginAPI.clearAllTimeouts();
            jsPsych.pluginAPI.cancelAllKeyboardResponses();

            // In case they're not visible already
            show(alien_0);
            show(alien_1);

            // Record responses.
            const state_2_key = ['arrowleft', 'arrowright'].indexOf(info.key);
            const state_2_choice = state_2_ids[state_2_key];
            const outcome = trial.outcomes[state_2_choice];
            response.state_2_rt = info.rt;
            response.state_2_key = state_2_key;
            response.state_2_choice = state_2_choice;
            response.outcome = outcome;

            // Make unchosen alien less visible.
            // aliens[1 - state_2_key].style.opacity = '0.75';
            await partial_fade_out(aliens[1 - state_2_key]);
            // aliens[state_2_key].style.outline = "red solid 2px";

            // Present feedback.
            state_2_feedback(state_2_key, outcome);

            // Pause for animation (2s).
            setTimeout(end_trial, trial.feedback_duration);
        };

        // Intermediate function to update screen objects from state 1 to state 2.
        const state_transition = async (state_2: number, state_1_key: number) => {

            // Define second state ids.
            // We're taking the randomization of aliens (0, 1) and adding an offset for state_2 (0, 2) to it.
            state_2_ids = state_2_ids.map((k) => k + 2 * state_2);

            // Assignments that depend on common / rare transitions
            // Assignments for common transition
            let transition_planet_colors = trial.planet_colors;
            let transition_ground_textures = trial.ground_textures;
            let transition_aliens = trial.aliens;
            if (trial.transition !== 1) {
                // Assignments for rare transition, if they exist
                if (trial.planet_colors_rare !== null) {
                    transition_planet_colors = trial.planet_colors_rare;
                }
                if (trial.ground_textures_rare !== null) {
                    transition_ground_textures = trial.ground_textures_rare;
                }
                if (trial.aliens_rare !== null) {
                    transition_aliens = trial.aliens_rare;
                }
            }

            // Update background.
            landscape_sky.setAttribute('state', '2');
            landscape_ground.setAttribute('state', '2');
            landscape_ground.style.background = "#2D2D2D";

            if (transition_ground_textures !== null) {
                landscape_ground_bg.style.maskImage = `url(${transition_ground_textures[state_2]})`;
                landscape_ground_bg.style.background = transition_planet_colors[state_2];
                show(landscape_ground_bg);
            }

            // Hide rocket elements.
            platform_0.setAttribute('state', '2');
            platform_1.setAttribute('state', '2');
            tower_0.setAttribute('state', '2');
            tower_1.setAttribute('state', '2');

            // Re-position chosen rocket.
            rockets[state_1_key].classList.remove('launch_rocket');
            // rockets[state_1_key].classList.add('land_rocket');
            rockets[state_1_key].setAttribute('state', '2');
            fires[state_1_key].style.display = 'none';
            rockets[1 - state_1_key].style.display = 'none';
            show(rockets[state_1_key]);
            if (trial.show_transition) {
                show(landscape_ground);
            }

            // Display aliens.
            alien_0_img.setAttribute('src', transition_aliens[state_2_ids[0]]);
            alien_1_img.setAttribute('src', transition_aliens[state_2_ids[1]]);
            alien_0.setAttribute('state', '2');
            alien_1.setAttribute('state', '2');

            // Optionally, show alien instructions for the current trial
            if (trial.alien_instructions !== null) {
                instructions.innerHTML = trial.alien_instructions;
                fade_in(instructions_box);
            }

            await sleep(500);
            rockets[state_1_key].classList.remove('land_rocket');
            await fade_out(rockets[state_1_key]);
            show(alien_0);
            show(alien_1);

            // start the response listener
            keyboardListener = jsPsych.pluginAPI.getKeyboardResponse({
                callback_function: after_second_response,
                valid_responses: trial.valid_responses_s2,
                rt_method: 'performance',
                persist: false,
                allow_held_key: false,
            });

            // end trial if no response.
            if (trial.choice_duration !== null) {
                jsPsych.pluginAPI.setTimeout(missed_response, trial.choice_duration);
            }
        };

        // Optionally, show the rocket firing and explain the outcome of which planet we are visiting
        const show_transition = async (state_2: number, state_1_key: number) => {

            // Adjust location of chosen rocket to center of screen
            
            // Hide rocket elements.
            hide(rockets[0]);
            hide(rockets[1]);
            hide(platform_0);
            hide(platform_1);
            hide(tower_0);
            hide(tower_1);
            // Re-position chosen rocket.
            rockets[state_1_key].classList.remove('launch_rocket');
            rockets[state_1_key].setAttribute('state', '3');
            fires[state_1_key].style.display = 'none';
            fade_in(rockets[state_1_key]);
            fade_in(planet_0);
            fade_out(landscape_ground);
            await fade_in(planet_1);
            if (trial.transition !== 1) {
                await sleep(500);
                if (state_2 === 0) {
                    await fade_in(solar_storm_right);
                } else {
                    await fade_in(solar_storm_left);
                }
            }
            fires[state_1_key].style.display = 'inherit';
            
            // Show an arrow of where we're going (left or right, not towards the solar storm)
            if (trial.transition !== 1) {
                instructions.innerHTML = `<p>Your rocket diverted due to a solar storm!</p>`;
                instructions_box.style.width = '350px';
                show(instructions_box);
            } else {
                instructions.innerHTML = `<p>Your rocket flew to its intended destination</p>`;
                instructions_box.style.width = '350px';
                show(instructions_box);
            }
            if (state_2 === 0) {
                fade_in(flight_arrow_left);
            } else {
                fade_in(flight_arrow_right);
            }
            await sleep(2000);
            await Promise.all([
                fade_out(flight_arrow_left),
                fade_out(flight_arrow_right),
                fade_out(instructions_box),
                fade_out(solar_storm_left),
                fade_out(solar_storm_right),
                fade_out(planets[1 - state_2]),
            ]);
            instructions_box.style.width = '600px';  // Reset in case we changed it
            fade_out(planets[state_2]);
            await fade_out(rockets[state_1_key]);
            state_transition(state_2, state_1_key);
        }

        // handle responses during state 1
        const after_first_response = (info: KeyboardResponse) => {
            // Kill all setTimeout handlers.
            jsPsych.pluginAPI.clearAllTimeouts();
            jsPsych.pluginAPI.cancelAllKeyboardResponses();

            // Record responses.
            response.state_1_rt = info.rt;
            let state_1_key = ['arrowleft', 'arrowright'].indexOf(info.key);
            response.state_1_key = state_1_key
            response.state_1_choice = state_1_ids[response.state_1_key];
            // Define state 2 as 0 or 1
            let state_2 = (trial.transition === 1) ? response.state_1_choice : 1 - response.state_1_choice;
            response.state_2 = state_2;

            // This is to avoid some preloading issues with mask images
            if (trial.ground_textures !== null) {
                landscape_ground_bg.style.maskImage = `url(${trial.ground_textures[1]})`;
            }

            // Handle animations
            // If animation = true, then the rocket blast off animation will play.
            // Otherwise, the next state of the trial will present immediately.
            if (trial.show_transition) {
                    fade_out(instructions_box);
                    fires[response.state_1_key].style.display = 'inherit';
                    // add launch_rocket to rocket
                    rockets[response.state_1_key].classList.add('launch_rocket');
                    setTimeout(() => { show_transition(state_2, state_1_key) }, 800);
            } else {
                if (trial.animation) {
                    fade_out(instructions_box);
                    fires[response.state_1_key].style.display = 'inherit';
                    // add launch_rocket to rocket
                    rockets[response.state_1_key].classList.add('launch_rocket');
                    setTimeout(() => { state_transition(state_2, state_1_key) }, 800);
                } else {
                    hide(instructions_box);
                    state_transition(state_2, state_1_key);
                }
            }
        };

        // This is to avoid some preloading issues with mask images
        if (trial.ground_textures !== null) {
            landscape_ground_bg_dummy_1.style.maskImage = `url(${trial.ground_textures[0]})`;
            landscape_ground_bg_dummy_2.style.maskImage = `url(${trial.ground_textures[1]})`;
        }
        if (trial.ground_textures_rare !== null) {
            landscape_ground_bg_dummy_3.style.maskImage = `url(${trial.ground_textures_rare[0]})`;
            landscape_ground_bg_dummy_4.style.maskImage = `url(${trial.ground_textures_rare[1]})`;
        }

        // Optionally, show rocket instructions for the current trial
        if (trial.rocket_instructions !== null) {
            instructions.innerHTML = trial.rocket_instructions;
            fade_in(instructions_box);
        }

        // start the response listener
        keyboardListener = jsPsych.pluginAPI.getKeyboardResponse({
            callback_function: after_first_response,
            valid_responses: trial.valid_responses_s1,
            rt_method: 'performance',
            persist: false,
            allow_held_key: false,
        });

        // end trial if no response.
        if (trial.choice_duration !== null) {
            jsPsych.pluginAPI.setTimeout(missed_response, trial.choice_duration);
        }
    };

    return plugin;
})();
