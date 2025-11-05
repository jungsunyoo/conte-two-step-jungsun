/* eslint-disable spaced-comment */
/* eslint-disable no-multi-spaces */

// ---------------------------------------//
// Define experiment parameters.
// ---------------------------------------//

// Define transition probabilities.
const trans_probs  = [0.7, 0.3];         // [common, uncommon]
const trans_bounds = [0.6, 0.8];         // bounds around common

// Define timing parameters.
const choice_duration = 10000;
const feedback_duration = 1200;

// Define randomization parameters.
const randomize_s1 = false;            // randomize left/right position of state 1 bandits
const randomize_s2 = false;            // randomize left/right position of state 2 bandits

// Define quality assurance parameters.
const missed_threshold = 6;
const missed_warning_threshold = 4;
let missed_responses = 0;

//---------------------------------------//
// Define stimulus features.
//---------------------------------------//
// The indices of the rocket and planet colors are mapped.
// That is, the first rocket will lead to the first planet
// under the common transition.

// Define stimulus constants.
// These all roughly correspond to one another
const color_names = ['purple', 'green', 'blue', 'red', 'cyan', 'yellow'];
const planet_colors = ['#9080b3', '#24a340', '#445ed1', '#ee6677', '#66cbee', '#cdbb43'];
const planet_colors_rare = ['#3cacb6', '#cecb87', '#6a9994', '#bb945e', '#85f2bd', '#e1804c'];
const font_colors = ['#754198', '#398667', '#416598', '#aa5349', '#008a88', '#707016'];
// These are rotated from the planet colors
const rocket_colors = ['#3bbeae', '#a78e1f', '#820867', '#7f8f5e', '#be5d3b', '#1f30a4'];
const rocket_color_names = ['cyan', 'yellow', 'purple', 'green', 'red', 'blue'];
const rocket_font_colors = ['#3bbeae', '#a78e1f', '#820867', '#7f8f5e', '#be5d3b', '#1f30a4'];

// Define stimulus assignments.
// Each of the pairs (0/1, 2/3, 4/5) are shuffled
let mapping = [
    jsPsych.randomization.shuffle([0, 1]),
    jsPsych.randomization.shuffle([2, 3]),
    jsPsych.randomization.shuffle([4, 5]),
].flat();
if (jsPsych.data.urlVariables().mapping !== undefined) {
    mapping = jsPsych.data.urlVariables().mapping.split(',').map((i) => parseInt(i, 10));
}

// Independently, shuffle the sides of the planet shapes.
const planet_sides_1 = jsPsych.randomization.shuffle([1, 2]);
const planet_sides_2 = jsPsych.randomization.shuffle([1, 2]);
const planet_sides_3 = jsPsych.randomization.shuffle([1, 2]);

const textures = [
    jsPsych.randomization.shuffle([1, 2]),
    jsPsych.randomization.shuffle([3, 4]),
].flat();
const texture_versions = [
    jsPsych.randomization.shuffle([1, 2]),
    jsPsych.randomization.shuffle([1, 2]),
].flat();
const textures_1 = [
    `../static/img/textures/texture-${textures[0]}-${texture_versions[0]}-warp-alpha.png`,
    `../static/img/textures/texture-${textures[1]}-${texture_versions[0]}-warp-alpha.png`,
];
// const textures_1_rare = [
//     `../static/img/textures/texture-${textures[0]}-${texture_versions[1]}-warp-alpha.png`,
//     `../static/img/textures/texture-${textures[1]}-${texture_versions[1]}-warp-alpha.png`,
// ];
const textures_practice = [
    `../static/img/textures/texture-${textures[0]}-${texture_versions[1]}-warp-alpha.png`,
    `../static/img/textures/texture-${textures[1]}-${texture_versions[1]}-warp-alpha.png`,
];
const textures_2 = [
    `../static/img/textures/texture-${textures[2]}-${texture_versions[2]}-warp-alpha.png`,
    `../static/img/textures/texture-${textures[3]}-${texture_versions[2]}-warp-alpha.png`,
];
const textures_2_rare = [
    `../static/img/textures/texture-${textures[2]}-${texture_versions[3]}-warp-alpha.png`,
    `../static/img/textures/texture-${textures[3]}-${texture_versions[3]}-warp-alpha.png`,
];

// Define task stimuli.
const task_info_1 = {
    planet_colors: mapping.slice(0, 2).map((i) => planet_colors[i]),
    planet_font_colors: mapping.slice(0, 2).map((i) => font_colors[i]),
    planet_names: mapping.slice(0, 2).map((i) => color_names[i]),
    textures: textures_1,
    rocket_colors: mapping.slice(0, 2).map((i) => rocket_colors[i]),
    rocket_font_colors: mapping.slice(0, 2).map((i) => rocket_font_colors[i]),
    rocket_names: mapping.slice(0, 2).map((i) => rocket_color_names[i]),
    aliens: jsPsych.randomization.shuffle([1, 2, 3, 4]).map((j, i) => `../static/img/aliens_svg/alien-A${j}-${color_names[mapping[i < 2 ? 0 : 1]]}.svg`),
    planets: mapping.slice(0, 2).map((i, j) => `../static/img/planets_svg/planet-A${planet_sides_1[j]}-${color_names[i]}.svg`),
};

// Randomize common and rare color sets
const task_2_alien_order = jsPsych.randomization.shuffle([1, 2, 3, 4]);
// const shufle_rare = false;
// let task_2_aliens;
// let task_2_aliens_rare;
// if (shufle_rare) {
//     if (Math.random() < 0.5) {
//         task_2_aliens = task_2_alien_order.map((j, i) => `../static/img/aliens_svg/alien-C${j}-${color_names[mapping[i < 2 ? 2 : 3]]}.svg`);
//         task_2_aliens_rare = task_2_alien_order.map((j, i) => `../static/img/aliens_svg/alien-C${j}-${color_names[mapping[i < 2 ? 2 : 3]]}-rare.svg`);
//     } else {
//         task_2_aliens = task_2_alien_order.map((j, i) => `../static/img/aliens_svg/alien-C${j}-${color_names[mapping[i < 2 ? 2 : 3]]}-rare.svg`);
//         task_2_aliens_rare = task_2_alien_order.map((j, i) => `../static/img/aliens_svg/alien-C${j}-${color_names[mapping[i < 2 ? 2 : 3]]}.svg`);
//     }
// } else {
const task_2_aliens = task_2_alien_order.map((j, i) => `../static/img/aliens_svg/alien-C${j}-${color_names[mapping[i < 2 ? 2 : 3]]}.svg`);
const task_2_aliens_rare = task_2_alien_order.map((j, i) => `../static/img/aliens_svg/alien-C${j}-${color_names[mapping[i < 2 ? 2 : 3]]}-alt.svg`);
const task_2_planet_colors = mapping.slice(2, 4).map((i) => planet_colors[i]);
const task_2_planet_colors_rare = mapping.slice(2, 4).map((i) => planet_colors_rare[i]);
// }
const task_info_2 = {
    planet_colors: task_2_planet_colors,
    planet_colors_rare: task_2_planet_colors_rare,
    planet_font_colors: mapping.slice(2, 4).map((i) => font_colors[i]),
    planet_names: mapping.slice(2, 4).map((i) => color_names[i]),
    textures: textures_2,
    textures_rare: textures_2_rare,
    rocket_colors: mapping.slice(2, 4).map((i) => rocket_colors[i]),
    rocket_font_colors: mapping.slice(2, 4).map((i) => rocket_font_colors[i]),
    rocket_names: mapping.slice(2, 4).map((i) => rocket_color_names[i]),
    aliens: task_2_aliens,
    aliens_rare: task_2_aliens_rare,
    planets: mapping.slice(2, 4).map((i, j) => `../static/img/planets_svg/planet-C${planet_sides_2[j]}-${color_names[i]}.svg`),
};

// Define practice stimuli.
const practice_info = {
    planet_colors: mapping.slice(4, 6).map((i) => planet_colors[i]),
    planet_font_colors: mapping.slice(4, 6).map((i) => font_colors[i]),
    planet_names: mapping.slice(4, 6).map((i) => color_names[i]),
    textures: textures_practice,
    rocket_colors: mapping.slice(4, 6).map((i) => rocket_colors[i]),
    rocket_font_colors: mapping.slice(4, 6).map((i) => rocket_font_colors[i]),
    rocket_names: mapping.slice(4, 6).map((i) => rocket_color_names[i]),
    aliens: jsPsych.randomization.shuffle([1, 2, 3, 4]).map((j, i) => `../static/img/aliens_svg/alien-B${j}-${color_names[mapping[i < 2 ? 4 : 5]]}.svg`),
    planets: mapping.slice(4, 6).map((i, j) => `../static/img/planets_svg/planet-B${planet_sides_3[j]}-${color_names[i]}.svg`),
};

// Define images to preload.
// eslint-disable-next-line no-unused-vars
const preload_images = [];
preload_images.push(...practice_info.aliens);
preload_images.push(...task_info_1.aliens);
preload_images.push(...task_info_2.aliens);
preload_images.push(...task_info_2.aliens_rare);
preload_images.push(...practice_info.planets);
preload_images.push(...task_info_1.planets);
preload_images.push(...task_info_2.planets);
preload_images.push(...practice_info.textures);
preload_images.push(...task_info_1.textures);
preload_images.push(...task_info_2.textures);
preload_images.push(...task_info_2.textures_rare);
preload_images.push('../static/img/rocks.png');
preload_images.push('../static/img/gems.png');
preload_images.push('../static/img/background-stars.png');
preload_images.push('../static/img/arrow.svg');
preload_images.push('../static/img/solar-storm.svg');

// ---------------------------------------//
// Define reward outcomes.
// ---------------------------------------//

// Uniform random means between 0.25 and 0.75
const reward_means = Array.from(Array(4)).map(() => (Math.random() / 2) + 0.25);

const reward_drift_sd = 0.025;
const reward_bound_lower = 0.25;
const reward_bound_upper = 0.75;

// Standard Normal variate using Box-Muller transform.
function randn_bm() {
    let u = 0;
    let v = 0;
    while (u === 0) u = Math.random(); // Converting [0,1) to (0,1)
    while (v === 0) v = Math.random();
    return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

// Random walk on each reward mean
function drift_rewards() {
    for (let n = 0; n < 4; n += 1) {
        // Drift
        reward_means[n] += randn_bm() * reward_drift_sd;
        // Reflect at bounbdaries
        // e.g. if we're at reward_bound_upper + 0.1, ended up at reward_bound_upper - 0.1
        // In theory, with a very large random draw, this could take multiple iterations to be properly bounded
        while ((reward_means[n] > reward_bound_upper) || (reward_means[n] < reward_bound_lower)) {
            if (reward_means[n] > reward_bound_upper) {
                reward_means[n] -= 2 * (reward_means[n] - reward_bound_upper);
            } else {
                reward_means[n] += 2 * (reward_bound_lower - reward_means[n]);
            }
        }
    }
}

const drifts_a1 = [];
for (let i = 0; i < 50; i += 1) {
    drift_rewards();
    drifts_a1.push(reward_means.slice());
}
const drifts_a2 = [];
for (let i = 0; i < 50; i += 1) {
    drift_rewards();
    drifts_a2.push(reward_means.slice());
}

// Reset reward means
reward_means[0] = (Math.random() / 2) + 0.25;
reward_means[1] = (Math.random() / 2) + 0.25;
reward_means[2] = (Math.random() / 2) + 0.25;
reward_means[3] = (Math.random() / 2) + 0.25;
const drifts_b1 = [];
for (let i = 0; i < 50; i += 1) {
    drift_rewards();
    drifts_b1.push(reward_means.slice());
}
const drifts_b2 = [];
for (let i = 0; i < 50; i += 1) {
    drift_rewards();
    drifts_b2.push(reward_means.slice());
}

// Define outcomes.
// Evaluate outcomes to define the trial-by-trial outcomes for each bandit.
const outcomes_a1 = drifts_a1.map((d) => d.map((p) => (Math.random() < p ? 1 : 0)));
const outcomes_a2 = drifts_a2.map((d) => d.map((p) => (Math.random() < p ? 1 : 0)));
const outcomes_b1 = drifts_b1.map((d) => d.map((p) => (Math.random() < p ? 1 : 0)));
const outcomes_b2 = drifts_b2.map((d) => d.map((p) => (Math.random() < p ? 1 : 0)));

// ---------------------------------------//
// Define transition probabilities.
// ---------------------------------------//
// Generate the trial-by-trial state transitions (common or uncommon) using
// the transition probabilities defined above. The while loop ensures that
// the sequence contains a fraction of common transitions within bounds.
function generate_transitions(n) {
    // Generate transition events.
    let transitions;
    let transitions_in_bounds = false;
    while (!transitions_in_bounds) {
        // Generate transition events.
        transitions = jsPsych.randomization.sampleWithReplacement([1, 0], n, trans_probs);

        // Compute average.
        const avg = transitions.reduce((a, b) => a + b, 0) / n;

        transitions_in_bounds = avg >= trans_bounds[0] && avg <= trans_bounds[1];
    }
    return transitions;
}

const transitions_a1 = generate_transitions(drifts_a1.length);
const transitions_a2 = generate_transitions(drifts_a2.length);
const transitions_b1 = generate_transitions(drifts_b1.length);
const transitions_b2 = generate_transitions(drifts_b2.length);

// ---------------------------------------//
// Define experiment timeline.
// ---------------------------------------//

const trials_a1 = [];
// Iteratively generate trials.
for (let i = 0; i < outcomes_a1.length; i += 1) {
    // Define trial.
    const trial = {
        type: 'two-step-trial',
        transition: transitions_a1[i],
        outcomes: outcomes_a1[i],
        rocket_colors: task_info_1.rocket_colors,
        planet_colors: task_info_1.planet_colors,
        aliens: task_info_1.aliens,
        ground_textures: task_info_1.textures,
        choice_duration,
        feedback_duration,
        randomize_s1,
        randomize_s2,
        trial_id_type: 'block_a1',
        // eslint-disable-next-line no-loop-func
        warn_above_threshold: () => missed_responses > missed_warning_threshold,
        data: {
            trial: i + 1,
            drifts: drifts_a1[i],
        },
        // eslint-disable-next-line no-loop-func
        on_finish(data) {
            // Store number of browser interactions
            data.browser_interactions = jsPsych.data.getInteractionData().filter({ trial: data.trial_index }).count();

            // Evaluate missing data
            if (data.state_1_choice == null || data.state_2_choice == null) {
                // Set missing data to true.
                data.missing = true;

                // Increment counter. Check if experiment should end.
                missed_responses += 1;
                if (missed_responses >= missed_threshold) {
                    low_quality = true;
                    jsPsych.endExperiment();
                }
            } else {
                // Set missing data to false.
                data.missing = false;
            }
        },
    };

    // Define looping node.
    const trial_node = {
        timeline: [trial],
        loop_function(data) {
            return data.values()[0].missing;
        },
    };

    // Append trial.
    trials_a1.push(trial_node);
}

const trials_a2 = [];
// Iteratively generate trials.
for (let i = 0; i < outcomes_a2.length; i += 1) {
    // Define trial.
    const trial = {
        type: 'two-step-trial',
        transition: transitions_a2[i],
        outcomes: outcomes_a2[i],
        rocket_colors: task_info_1.rocket_colors,
        planet_colors: task_info_1.planet_colors,
        aliens: task_info_1.aliens,
        ground_textures: task_info_1.textures,
        choice_duration,
        feedback_duration,
        randomize_s1,
        randomize_s2,
        trial_id_type: 'block_a2',
        // eslint-disable-next-line no-loop-func
        warn_above_threshold: () => missed_responses > missed_warning_threshold,
        data: {
            trial: i + 1,
            drifts: drifts_a2[i],
        },
        // eslint-disable-next-line no-loop-func
        on_finish(data) {
            // Store number of browser interactions
            data.browser_interactions = jsPsych.data.getInteractionData().filter({ trial: data.trial_index }).count();

            // Evaluate missing data
            if (data.state_1_choice == null || data.state_2_choice == null) {
                // Set missing data to true.
                data.missing = true;

                // Increment counter. Check if experiment should end.
                missed_responses += 1;
                if (missed_responses >= missed_threshold) {
                    low_quality = true;
                    jsPsych.endExperiment();
                }
            } else {
                // Set missing data to false.
                data.missing = false;
            }
        },
    };

    // Define looping node.
    const trial_node = {
        timeline: [trial],
        loop_function(data) {
            return data.values()[0].missing;
        },
    };

    // Append trial.
    trials_a2.push(trial_node);
}

const trials_b1 = [];
// Iteratively generate trials.
for (let i = 0; i < outcomes_b1.length; i += 1) {
    // Define trial.
    const trial = {
        type: 'two-step-trial',
        transition: transitions_b1[i],
        outcomes: outcomes_b1[i],
        rocket_colors: task_info_2.rocket_colors,
        planet_colors: task_info_2.planet_colors,
        planet_colors_rare: task_info_2.planet_colors_rare,
        aliens: task_info_2.aliens,
        aliens_rare: task_info_2.aliens_rare,
        ground_textures: task_info_2.textures,
        ground_textures_rare: task_info_2.textures_rare,
        choice_duration,
        feedback_duration,
        randomize_s1,
        randomize_s2,
        trial_id_type: 'block_b1',
        // eslint-disable-next-line no-loop-func
        warn_above_threshold: () => missed_responses > missed_warning_threshold,
        data: {
            trial: i + 1,
            drifts: drifts_b1[i],
        },
        // eslint-disable-next-line no-loop-func
        on_finish(data) {
            // Store number of browser interactions
            data.browser_interactions = jsPsych.data.getInteractionData().filter({ trial: data.trial_index }).count();

            // Evaluate missing data
            if (data.state_1_choice == null || data.state_2_choice == null) {
                // Set missing data to true.
                data.missing = true;

                // Increment counter. Check if experiment should end.
                missed_responses += 1;
                if (missed_responses >= missed_threshold) {
                    low_quality = true;
                    jsPsych.endExperiment();
                }
            } else {
                // Set missing data to false.
                data.missing = false;
            }
        },
    };

    // Define looping node.
    const trial_node = {
        timeline: [trial],
        loop_function(data) {
            return data.values()[0].missing;
        },
    };

    // Append trial.
    trials_b1.push(trial_node);
}

const trials_b2 = [];
// Iteratively generate trials.
for (let i = 0; i < outcomes_b2.length; i += 1) {
    // Define trial.
    const trial = {
        type: 'two-step-trial',
        transition: transitions_b2[i],
        outcomes: outcomes_b2[i],
        rocket_colors: task_info_2.rocket_colors,
        planet_colors: task_info_2.planet_colors,
        planet_colors_rare: task_info_2.planet_colors_rare,
        aliens: task_info_2.aliens,
        aliens_rare: task_info_2.aliens_rare,
        ground_textures: task_info_2.textures,
        ground_textures_rare: task_info_2.textures_rare,
        choice_duration,
        feedback_duration,
        randomize_s1,
        randomize_s2,
        trial_id_type: 'block_b2',
        // eslint-disable-next-line no-loop-func
        warn_above_threshold: () => missed_responses > missed_warning_threshold,
        data: {
            trial: i + 1,
            drifts: drifts_b2[i],
        },
        // eslint-disable-next-line no-loop-func
        on_finish(data) {
            // Store number of browser interactions
            data.browser_interactions = jsPsych.data.getInteractionData().filter({ trial: data.trial_index }).count();

            // Evaluate missing data
            if (data.state_1_choice == null || data.state_2_choice == null) {
                // Set missing data to true.
                data.missing = true;

                // Increment counter. Check if experiment should end.
                missed_responses += 1;
                if (missed_responses >= missed_threshold) {
                    low_quality = true;
                    jsPsych.endExperiment();
                }
            } else {
                // Set missing data to false.
                data.missing = false;
            }
        },
    };

    // Define looping node.
    const trial_node = {
        timeline: [trial],
        loop_function(data) {
            return data.values()[0].missing;
        },
    };

    // Append trial.
    trials_b2.push(trial_node);
}

// eslint-disable-next-line no-unused-vars
const TWO_STEP_TASK_01 = {
    timeline: trials_a1,
};
// eslint-disable-next-line no-unused-vars
const TWO_STEP_TASK_02 = {
    timeline: trials_b1,
};
// eslint-disable-next-line no-unused-vars
const TWO_STEP_TASK_03 = {
    timeline: trials_a2,
};
// eslint-disable-next-line no-unused-vars
const TWO_STEP_TASK_04 = {
    timeline: trials_b2,
};

// ---------------------------------------//
// Define transition screens.
// ---------------------------------------//

// Define ready screen.
// eslint-disable-next-line no-unused-vars
const READY_01 = {
    type: 'two-step-instructions',
    pages: [
        "<p>Great job! You've finished the instructions.</p><p>We'll get started with the real game now.</p>",
        "<p>For the real game, you're flying to a new galaxy. Enjoy your time in this galaxy!</p>",
        '<p>This galaxy has new planets, aliens, and rocket ships.</p><p>However, the rules of the game <b>have not changed</b>.</p>',
        "Get ready to begin <b>Block 1 of 4</b>. It will take ~4 minutes.<br>Press next when you're ready to start.",
    ],
};

// eslint-disable-next-line no-unused-vars
const READY_02 = {
    type: 'two-step-instructions',
    pages: [
        '<p>You are now exploring a different galaxy. Enjoy your time in this galaxy!</p>',
        '<p>This galaxy has new planets, aliens, and rocket ships.</p>',
        '<p>Take a break for a few moments and press any button when you are ready to continue.</p>',
        "Get ready to begin <b>Block 2 of 4</b>. It will take ~4 minutes.<br>Press next when you're ready to start.",
    ],
};

// eslint-disable-next-line no-unused-vars
const READY_03 = {
    type: 'two-step-instructions',
    pages: [
        '<p>You have returned to the first galaxy!</p>',
        '<p>You will see the planets, aliens, and rocket ships from the first time you were in that galaxy.</p>',
        '<p>Take a break for a few moments and press any button when you are ready to continue.</p>',
        "Get ready to begin <b>Block 3 of 4</b>. It will take ~4 minutes.<br>Press next when you're ready to start.",
    ],
};

// eslint-disable-next-line no-unused-vars
const READY_04 = {
    type: 'two-step-instructions',
    pages: [
        '<p>You have returned to the second galaxy!</p>',
        '<p>You will see the planets, aliens, and rocket ships from the first time you were in that galaxy.</p>',
        '<p>Take a break for a few moments and press any button when you are ready to continue.</p>',
        "Get ready to begin <b>Block 3 of 4</b>. It will take ~4 minutes.<br>Press next when you're ready to start.",
    ],
};

// ---------------------------------------//
// Define end of experiment screens.
// ---------------------------------------//

// Define finish screen.
const instructions_04 = {
    type: 'two-step-instructions',
    pages: [
        "<p>Great job! You've finished the task.</p><p>Before you finish, we have a couple of short questions for you.</p>",
    ],
};

// Define comprehension check.
const quiz_04a = {
    type: 'two-step-comprehension',
    prompts: [
        `Which rocket ship went mostly to the <b><font color='${task_info_1.planet_font_colors[0]}'>${task_info_1.planet_names[0]}</font></b> planet?`,
        `Which rocket ship went mostly to the <b><font color='${task_info_1.planet_font_colors[1]}'>${task_info_1.planet_names[1]}</font></b> planet?`,
    ],
    options: [
        task_info_1.rocket_names,
        task_info_1.rocket_names,
    ],
    correct: [
        task_info_1.rocket_names[0],
        task_info_1.rocket_names[1],
    ],
};

const quiz_04b = {
    type: 'two-step-comprehension',
    prompts: [
        `Which rocket ship went mostly to the <b><font color='${task_info_2.planet_font_colors[0]}'>${task_info_2.planet_names[0]}</font></b> planet?`,
        `Which rocket ship went mostly to the <b><font color='${task_info_2.planet_font_colors[1]}'>${task_info_2.planet_names[1]}</font></b> planet?`,
    ],
    options: [
        task_info_2.rocket_names,
        task_info_2.rocket_names,
    ],
    correct: [
        task_info_2.rocket_names[0],
        task_info_2.rocket_names[1],
    ],
};

// eslint-disable-next-line no-unused-vars
const FINISHED = {
    timeline: [
        instructions_04,
        quiz_04a,
        quiz_04b,
    ],
};
