/* eslint-disable spaced-comment */
/* eslint-disable max-len */
/**
* jspsych-two-step
* Sam Zorowitz, Branson Byers, Gili Karni
*
* plugin to run a practice trial of the second stage of the two-step task
**/

import type {jsPsychType} from '../../lib/jspsych-6.3.1/jspsych';
declare var jsPsych: jsPsychType;

export interface AlienPracticeTrial {
    outcomes: number[];
    aliens: string[];
    planet_color: string;
    ground_texture: string;
    randomize: boolean;
    valid_responses: string[];
    choice_duration: number | null;
    feedback_duration: number;
    feedback_text: null | string;
    instructions_text: null | string;
    iti_duration: number;
}

export interface AlienPracticeData {
    state_2_key: number | null;
    state_2_choice: number | null;
    state_2_rt: number | null;
    outcome: number | null;
}

interface KeyboardResponse {
    rt: number;
    key: string;
}

jsPsych.plugins["alien-practice"] = (function() {
    const plugin = { info: {}, trial: {} };

    plugin.info = {
        name: 'alien-practice',
        description: '',
        parameters: {
            outcomes: {
                type: jsPsych.plugins.parameterType.INT,
                array: true,
                pretty_name: 'Outcomes',
                description: 'Reward outcome for each bandit (reward = 1, no reward = 0)'
            },
            aliens: {
                type: jsPsych.plugins.parameterType.HTML_STRING,
                array: true,
                pretty_name: 'Aliens',
                description: 'Paths to alien images (length 2 array).'
            },
            planet_color: {
                type: jsPsych.plugins.parameterType.HTML_STRING,
                pretty_name: 'Planet color',
                description: 'Colors of the alien planet.'
            },
            ground_texture: {
                type: jsPsych.plugins.parameterType.HTML_STRING,
                pretty_name: 'Planet texture',
                default: null,
                description: 'Texture of the alien planet.'
            },
            randomize: {
                type: jsPsych.plugins.parameterType.BOOL,
                pretty_name: 'Randomize',
                default: true,
                description: 'Randomize left/right positions of aliens.'
            },
            valid_responses: {
                type: jsPsych.plugins.parameterType.KEY,
                array: true,
                pretty_name: 'Valid responses',
                default: ['arrowleft', 'arrowright'],
                description: 'The keys the subject is allowed to press to respond to the stimulus.'
            },
            choice_duration: {
                type: jsPsych.plugins.parameterType.INT,
                pretty_name: 'Choice duration',
                default: null,
                description: 'How long to listen for responses before trial ends.'
            },
            feedback_duration: {
                type: jsPsych.plugins.parameterType.INT,
                pretty_name: 'Trial duration',
                default: 1000,
                description: 'How long to show feedback before it ends.'
            },
            feedback_text: {
                type: jsPsych.plugins.parameterType.HTML_STRING,
                pretty_name: 'Feedback text',
                default: null,
                description: 'Text to display as feedback.',
            },
            instructions_text: {
                type: jsPsych.plugins.parameterType.HTML_STRING,
                pretty_name: 'Instructions text',
                default: null,
                description: 'Text to display as instruction.',
            },
            iti_duration: {
                type: jsPsych.plugins.parameterType.INT,
                pretty_name: 'Inter-trial interval duration',
                default: 1000,
                description: 'How long to hide stimuli on start of trial.'
            }
        }
    }

    // async function that waits for an element to be rendered
    const getElement = async (selector: string): Promise<HTMLElement> => {
        while ( document.querySelector(selector) === null) {
        await new Promise( resolve => requestAnimationFrame(resolve) )
        }
        return document.querySelector(selector) as HTMLElement; 
    };

    plugin.trial = async (display_element: Element, trial: AlienPracticeTrial) => {
        //---------------------------------------//
        // Define HTML.
        //---------------------------------------//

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
      visibility: hidden;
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
        new_html += '<div class="landscape-sky" state="2">';
        new_html += '<div class="stars"></div>';
        new_html += '</div>';

        // Draw ground.
        new_html += `<div class="landscape-ground" state="2" style="background: #2D2D2D">`;
        new_html += `<div class="landscape-ground-bg" style="mask-image: url(${trial.ground_texture}); background: ${trial.planet_color}; visibility: visible"></div>`;
        new_html += '</div>';

        // const landscape_ground_bg = await getElement('.landscape-ground-bg');

        // if (trial.ground_texture !== null) {
        //     landscape_ground_bg.style.opacity = "0.25";
        //     landscape_ground_bg.style.background = `url(${trial.ground_texture}) repeat top center`;
        // }

        // Define mapping of aliens to sides.
        let state_2_ids = [0, 1];
        if (trial.randomize) { state_2_ids = jsPsych.randomization.shuffle(state_2_ids); }

        // Draw aliens
        state_2_ids.forEach((j, i) => {
            new_html += `<div class="alien" id="alien-${i}" state="2" side="${i}" style="display: none;">`;
            new_html += `<img id="alien-${i}-img" src="${trial.aliens[state_2_ids[i]]}"></img>`;
            new_html += '</div>';
            new_html += `<div class="diamond" id="diamond-${i}" state="1" side="${i}"></div>`;
            new_html += `<div class="rock" id="rock-${i}" state="1" side="${i}"></div>`;
        });

        // Draw instructions
        new_html += '<div class="instructions-box"><div class="instructions"></div></div>';

        // Close wrapper.
        new_html += '</div>';

        // draw
        display_element.innerHTML = new_html;

        const instructions = await getElement('.instructions');
        const instructions_box = await getElement('.instructions-box');
        const diamond_0 = await getElement('#diamond-0');
        const diamond_1 = await getElement('#diamond-1');
        const rock_0 = await getElement('#rock-0');
        const rock_1 = await getElement('#rock-1');
        const diamonds = [diamond_0, diamond_1];
        const rocks = [rock_0, rock_1];

        const alien_0 = await getElement('#alien-0');
        const alien_1 = await getElement('#alien-1');

        //---------------------------------------//
        // Response handling.
        //---------------------------------------//

        // confirm screen resolution
        const screen_resolution = [window.innerWidth, window.innerHeight];
        let minimum_resolution = 1;
        if (screen_resolution[0] < 540 || screen_resolution[1] < 400) {
            minimum_resolution = 0;
        }
        // Preallocate space
        const response: AlienPracticeData = {
            state_2_key: null,
            state_2_choice: null,
            state_2_rt: null,
            outcome: null,
        };

        let keyboardListener = '';

        // function to handle missed responses
        const missed_response = () => {
            // Kill all setTimeout handlers.
            jsPsych.pluginAPI.clearAllTimeouts();
            jsPsych.pluginAPI.cancelAllKeyboardResponses();

            // Display warning message.
            const msg = '<p style="position: absolute; left: 50%; top: 50%; -webkit-transform: translate(-50%, -50%); transform: translate(-50%, -50%); font-size: 20px; line-height: 1.5em; color: black">You did not respond within the allotted time. Please pay more attention on the next trial.';

            display_element.innerHTML = '<style>.jspsych-content-wrapper {background: #606060;}</style><div class="two-step-container" style="background: #FFFFFF;">' + msg + '</div>';

            jsPsych.pluginAPI.setTimeout(end_trial, 5000);
        };

        // function to present second state feedback.
        const state_2_feedback = (side: number, outcome: number) => {
            // display_element.querySelector('#alien-' + side).setAttribute('status', 'chosen');
            if (outcome === 1) {
                diamonds[side].setAttribute('status', 'chosen');
            } else {
                rocks[side].setAttribute('status', 'chosen');
            }
        };

        // function to handle responses by the subject
        const after_second_response = (info: KeyboardResponse) => {
            // Make sure instructions box is hidden.
            instructions_box.style.visibility = 'hidden';

            // Kill all setTimeout handlers.
            jsPsych.pluginAPI.clearAllTimeouts();
            jsPsych.pluginAPI.cancelAllKeyboardResponses();

            // Record responses.
            response.state_2_rt = info.rt;
            response.state_2_key = trial.valid_responses.indexOf(info.key);
            response.state_2_choice = state_2_ids[response.state_2_key];
            response.outcome = trial.outcomes[response.state_2_choice];

            // Present feedback.
            state_2_feedback(response.state_2_key, response.outcome);

            // Optionally display feedback text.
            if (trial.feedback_text !== null) {
                instructions.innerHTML = `<p>${trial.feedback_text}</p>`;
                instructions_box.style.visibility = 'visible';
            }

            // Pause for animation (2s).
            setTimeout(end_trial, trial.feedback_duration);
        };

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
                state_2_ids: state_2_ids,
                state_2_key: response.state_2_key,
                state_2_choice: response.state_2_choice,
                state_2_rt: response.state_2_rt,
                outcome: response.outcome,
                screen_resolution: screen_resolution,
                minimum_resolution: minimum_resolution
            };

            // clear the display
            display_element.innerHTML = '';

            // move on to the next trial
            jsPsych.finishTrial(trial_data);
        };

        // hide stimuli during iti
        jsPsych.pluginAPI.setTimeout(() => {
            // unhide stimili
            alien_0.style.display = 'block';
            alien_1.style.display = 'block';
            alien_0.style.visibility = 'visible';
            alien_1.style.visibility = 'visible';

            if (trial.instructions_text !== null) {
                instructions.innerHTML = `<p>${trial.instructions_text}</p>`;
                instructions_box.style.visibility = 'visible';
            }

            // start the response listener
            keyboardListener = jsPsych.pluginAPI.getKeyboardResponse({
                callback_function: after_second_response,
                valid_responses: trial.valid_responses,
                rt_method: 'performance',
                persist: false,
                allow_held_key: false,
            });
        }, trial.iti_duration);

        // end trial if no response.
        if (trial.choice_duration !== null) {
            jsPsych.pluginAPI.setTimeout(missed_response, trial.choice_duration + trial.iti_duration);
        }
    };
    return plugin;
})();
