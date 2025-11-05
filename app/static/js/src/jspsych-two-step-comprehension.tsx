/* eslint-disable max-len */
/**
* jspsych-two-step-comprehension
* Sam Zorowitz
*
* plugin for running the comprehension check for the two-step task
*
* */

import type {jsPsychType} from '../../lib/jspsych-6.3.1/jspsych';
declare var jsPsych: jsPsychType;

export interface TwoStepComprehension {
    prompts: string[];
    options: string[][];
    correct: string[];
    button_label: string;
}

jsPsych.plugins['two-step-comprehension'] = (() => {
    const plugin = { info: {}, trial: {} };

    plugin.info = {
        name: 'two-step-comprehension',
        description: '',
        parameters: {
            prompts: {
                type: jsPsych.plugins.parameterType.HTML_STRING,
                array: true,
                pretty_name: 'Prompts',
                description: 'Comprehension check questions',
            },
            options: {
                type: jsPsych.plugins.parameterType.HTML_STRING,
                array: true,
                pretty_name: 'Options',
                description: 'Comprehension check question options',
            },
            correct: {
                type: jsPsych.plugins.parameterType.STRING,
                array: true,
                pretty_name: 'Correct',
                description: 'Answers to comprehension check questions',
            },
            button_label: {
                type: jsPsych.plugins.parameterType.STRING,
                pretty_name: 'Button label',
                default: 'Continue',
                description: 'Label of the button.',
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

    plugin.trial = async (display_element: Element, trial: TwoStepComprehension) => {
        // Plug-in setup
        const plugin_id_name = 'jspsych-survey-multi-choice';
        // const plugin_id_selector = `#${plugin_id_name}`;
        // const _join = ( /*args*/ ) => {
        //     const arr = Array.prototype.slice.call(arguments, _join.length);
        //     return arr.join(separator = '-');
        // };

        // ---------------------------------- //
        // Section 1: Define HTML             //
        // ---------------------------------- //

        // Define CSS styling.
        let html = '';

        html += `<style>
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
    .comprehension-box {
      position: absolute;
      top: 50%;
      left: 50%;
      -webkit-transform: translate3d(-50%, -50%, 0);
      transform: translate3d(-50%, -50%, 0);
      width: 600px;
      height: 400px;
      background: #ffffff;
      border: 2px solid black;
      border-radius: 12px;
      font-size: 16px;
      line-height: 1.5em;
    }
    .comprehension-box .jspsych-survey-multi-choice-preamble h4 {
      font-size: 18px;
      margin-block-start: 1em;
      margin-block-end: 1.2em
    }
    .comprehension-box .jspsych-survey-multi-choice-question {
      margin-top: 0em;
      margin-bottom: 1.0em;
      text-align: left;
      padding-left: 2em;
    }
    .comprehension-box .jspsych-survey-multi-choice-horizontal .jspsych-survey-multi-choice-text {
      text-align: left;
      margin: 0em 0em 0em 0em
    }
    .comprehension-box .jspsych-survey-multi-choice-horizontal .jspsych-survey-multi-choice-option {
      display: inline-block;
      margin: 0.33em 1em 0em 1em;
    }
    .comprehension-box .jspsych-survey-multi-choice-option input[type='radio'] {
      margin-right: 0.5em;
      width: 16px;
      height: 16px;
    }
    .comprehension-box input[type='submit'] {
      position: absolute;
      top: 95%;
      left: 50%;
      -webkit-transform: translate(-50%, -50%);
      transform: translate(-50%, -50%);
      font-size: 16px;
      padding: 4px 8px;
    }
    </style>`;

        // Draw background
        html += '<div class="two-step-container">';
        html += '<div class="landscape-sky" state="1"><div class="stars"></div></div>';
        html += '<div class="landscape-ground" state="1"></div>';

        // form element
        // const trial_form_id = _join(plugin_id_name, 'form');
        const trial_form_id = `${plugin_id_name}-form`;
        display_element.innerHTML += `<form id="${trial_form_id}"></form>`;

        // Show preamble text
        html += '<div class="comprehension-box">';
        html += '<div class="jspsych-survey-multi-choice-preamble"><h4>To continue, you must answer the following correctly:</h4></div>';

        // Initialize form element
        html += '<form id="jspsych-survey-multi-choice-form">';

        // Iteratively add comprehension questions.
        for (let i = 0; i < trial.prompts.length; i += 1) {
            // Initialize item
            html += `<div id="jspsych-survey-multi-choice-${i}" class="jspsych-survey-multi-choice-question jspsych-survey-multi-choice-horizontal" data-name="Q${i}">`;

            // Add question text
            html += `<p class="jspsych-survey-multi-choice-text survey-multi-choice">${trial.prompts[i]}</p>`;

            // Iteratively add options.
            for (let j = 0; j < trial.options[i].length; j += 1) {
                // Option 1: True
                html += `<div id="jspsych-survey-multi-choice-option-${i}-${j}" class="jspsych-survey-multi-choice-option">`;
                html += `<input type="radio" name="jspsych-survey-multi-choice-response-${i}" id="jspsych-survey-multi-choice-response-${i}-${j}" value="${trial.options[i][j]}" required>`;
                html += `<label class="jspsych-survey-multi-choice-text" for="jspsych-survey-multi-choice-response-${i}-${j}">${trial.options[i][j]}</label>`;
                html += '</div>';
            }
            // Close item
            html += '<br></div>';
        }

        // add submit button
        // eslint-disable-next-line prefer-template
        html += '<input type="submit" id="' + plugin_id_name + '-next" class="' + plugin_id_name + ' jspsych-btn"' + (trial.button_label ? ' value="' + trial.button_label + '"' : '') + '"></input>';

        // End HTML
        html += '</form>';
        html += '</div>';
        html += '</div>';

        // Display HTML
        display_element.innerHTML = html;
        
        const submitForm = await getElement('form')

        // ---------------------------------- //
        // Section 2: jsPsych Functions       //
        // ---------------------------------- //

        let startTime = 0;

        // Detect submit button press
        submitForm.addEventListener('submit', (event) => {
            event.preventDefault();

            // Measure response time
            const endTime = performance.now();
            const response_time = endTime - startTime;

            // Gather responses
            const responses = [];
            let num_errors = 0;
            for (let i = 0; i < trial.prompts.length; i += 1) {
                // Find matching question.
                const match = display_element.querySelector(`#jspsych-survey-multi-choice-${i}`);
                const val = (match!.querySelector('input[type=radio]:checked') as HTMLInputElement)!.value;

                // Store response
                responses.push(val);

                // Check accuracy
                if (trial.correct[i] !== val) {
                    num_errors += 1;
                }
            }

            // store data
            const trial_data = {
                responses,
                num_errors,
                rt: response_time,
            };

            // clear html
            display_element.innerHTML += '';

            // next trial
            jsPsych.finishTrial(trial_data);
        });

        startTime = performance.now();
    };

    return plugin;
})();
