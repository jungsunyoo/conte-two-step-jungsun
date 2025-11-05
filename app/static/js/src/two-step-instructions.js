/* eslint-disable no-multi-spaces */
/* eslint-disable key-spacing */
/* eslint-disable no-else-return */
/* eslint-disable spaced-comment */
/* eslint-disable max-len */
/* global practice_info, choice_duration, feedback_duration, randomize_s1, randomize_s2 */
/* global task_info_2 */
//---------------------------------------//
// Define instructions parameters
//---------------------------------------//

// Define comprehension thresholds.
const max_errors = 0;
const max_loops = 10;
let n_loops = 0;

//---------------------------------------//
// Define instructions (section 1a)
//---------------------------------------//
// The purpose of this section is to introduce the “alien space trading” mechanic.
// The key pieces of information to communicate are:
//   - The two planets and their respective aliens
//   - Trading with aliens for treasure or junk
//   - Probabilistic nature of trading
//   - Keyboard keys for making choices

// Define instructions screens.

// function reconstructInstructions(pagesList) {
//     return {
//         type: 'two-step-instructions',
//         pages: pagesList.map((p) => p.html),
//         add_single_rocket_1: pagesList.map((p) => p.add_single_rocket_1),
//         add_planets: pagesList.map((p) => p.add_planets),
//         add_aliens: pagesList.map((p) => p.add_aliens),
//         add_rockets: pagesList.map((p) => p.add_rockets),
//         add_diamonds: pagesList.map((p) => p.add_diamonds),
//         add_rocks: pagesList.map((p) => p.add_rocks),
//         diamonds_offset: pagesList.map((p) => p.diamonds_offset),
//         rocks_offset: pagesList.map((p) => p.rocks_offset),
//     };
// }

function reconstructInstructions(pagesList) {
    const keys = [
        'add_single_rocket_1',
        'add_single_rocket_2',
        'add_planets',
        'add_aliens',
        'add_rockets',
        'add_diamonds',
        'add_rocks',
        'add_arrow_left',
        'add_arrow_right',
        'add_solar_storm',
        'diamonds_offset',
        'rocks_offset',
    ];

    const result = {
        type: 'two-step-instructions',
        pages: pagesList.map((p) => p.html),
    };

    for (let i = 0; i < keys.length; i += 1) {
        const key = keys[i];
        const values = pagesList.map((p) => (key in p ? p[key] : null));
        const hasAny = values.some((v) => v !== null);
        if (hasAny) result[key] = values;
    }

    return result;
}

const instructions_1a_pages = [
    {
        html: '<p>In this game, you are an explorer in space.<br>You will be trading with different aliens in search of treasure.</p>',
        add_single_rocket_1: false,
        add_planets: false,
        add_aliens: [1],
        add_rockets: false,
        add_diamonds: true,
        add_rocks: false,
        diamonds_offset: false,
        rocks_offset: false,
    },
    {
        html: `<p>To find treasure, a space ship can take you to planets. For example, here are the <br><b><font color='${practice_info.planet_font_colors[0]}'>${practice_info.planet_names[0]}</font></b> planet and the <b><font color='${practice_info.planet_font_colors[1]}'>${practice_info.planet_names[1]}</font></b> planet, where the aliens live.</p>`,
        add_single_rocket_1: true,
        add_planets: true,
        add_aliens: false,
        add_rockets: false,
        add_diamonds: false,
        add_rocks: false,
        diamonds_offset: false,
        rocks_offset: false,
    },
    {
        html: `<p>Each planet has two aliens on it:</p><p>The <b><font color='${practice_info.planet_font_colors[0]}'>${practice_info.planet_names[0]}</font></b> aliens live on the <b><font color='${practice_info.planet_font_colors[0]}'>${practice_info.planet_names[0]}</font></b> planet.</p><p>The <b><font color='${practice_info.planet_font_colors[1]}'>${practice_info.planet_names[1]}</font></b> aliens live on the <b><font color='${practice_info.planet_font_colors[1]}'>${practice_info.planet_names[1]}</font></b> planet.</p>`,
        add_single_rocket_1: false,
        add_planets: true,
        add_aliens: true,
        add_rockets: false,
        add_diamonds: false,
        add_rocks: false,
        diamonds_offset: false,
        rocks_offset: false,
    },
    {
        html: '<p>Later, you will visit other planets, but let\'s explore these two.</p>',
        add_single_rocket_1: false,
        add_planets: true,
        add_aliens: false,
        add_rockets: false,
        add_diamonds: false,
        add_rocks: false,
        diamonds_offset: false,
        rocks_offset: false,
    },
    {
        html: '<p>When you visit a planet, you can choose an alien to trade with.</p><p>&nbsp;</p>',
        add_single_rocket_1: false,
        add_planets: false,
        add_aliens: [1],
        add_rockets: false,
        add_diamonds: false,
        add_rocks: false,
        diamonds_offset: false,
        rocks_offset: false,
    },
    {
        html: '<p>When you visit a planet, you can choose an alien to trade with.</p><p>When you trade with an alien, it will either give you <b>treasure</b> or <b>junk</b>.</p>',
        add_single_rocket_1: false,
        add_planets: false,
        add_aliens: [1],
        add_rockets: false,
        add_diamonds: true,
        add_rocks: true,
        diamonds_offset: [-20, 0],
        rocks_offset: [0, 0],
    },
    {
        html: '<p>Treasure is valuable.</p><p>This is what treasure looks like.</p>',
        add_single_rocket_1: false,
        add_planets: false,
        add_aliens: false,
        add_rockets: false,
        add_diamonds: true,
        add_rocks: false,
        diamonds_offset: false,
        rocks_offset: false,
    },
    {
        html: '<p>Junk is worthless.</p><p>This is what junk looks like.</p>',
        add_single_rocket_1: false,
        add_planets: false,
        add_aliens: false,
        add_rockets: false,
        add_diamonds: false,
        add_rocks: true,
        diamonds_offset: false,
        rocks_offset: false,
    },
    {
        html: '<p>To choose an alien to trade with, you will use the</p><p><b>left/right arrow keys</b> on your keyboard.</p><p><b>Left</b> will choose the left alien, and <b>right</b> will choose the right alien.</p>',
        add_single_rocket_1: false,
        add_planets: false,
        add_aliens: [0, 1],
        add_rockets: false,
        add_diamonds: false,
        add_rocks: false,
        diamonds_offset: false,
        rocks_offset: false,
    },
    {
        html: '<p>If that alien that you chose has treasure, he will share it with you!</p>',
        add_single_rocket_1: false,
        add_planets: false,
        add_aliens: [1],
        add_rockets: false,
        add_diamonds: true,
        add_rocks: false,
        diamonds_offset: false,
        rocks_offset: false,
    },
    {
        html: '<p>An alien may not give you treasure <i>every</i> time you trade with it.</p><p>Sometimes aliens may not have treasure to give.</p>',
        add_single_rocket_1: false,
        add_planets: false,
        add_aliens: [1],
        add_rockets: false,
        add_diamonds: false,
        add_rocks: true,
        diamonds_offset: false,
        rocks_offset: false,
    },
    {
        html: '<p>It is hard to tell how much treasure each alien has, but if an alien gives you treasure often, you may want to keep that in mind.</p>',
        add_single_rocket_1: false,
        add_planets: false,
        add_aliens: [1],
        add_rockets: false,
        add_diamonds: true,
        add_rocks: false,
        diamonds_offset: false,
        rocks_offset: false,
    },
    {
        html: '<p>How often one alien has treasure might also change with time. An alien that always has treasure now may not have very much treasure later, or vice versa.</p>',
        add_single_rocket_1: false,
        add_planets: false,
        add_aliens: [1],
        add_rockets: false,
        add_diamonds: false,
        add_rocks: false,
        diamonds_offset: false,
        rocks_offset: false,
    },
    {
        html: '<p>If you recently visited one alien and he gave you treasure, you may want to visit him again soon!</p>',
        add_single_rocket_1: false,
        add_planets: false,
        add_aliens: [1],
        add_rockets: false,
        add_diamonds: true,
        add_rocks: false,
        diamonds_offset: false,
        rocks_offset: false,
    },
    {
        html: '<p>But if you visited the alien and he had no treasure, it may be a better idea to visit another alien.</p>',
        add_single_rocket_1: false,
        add_planets: false,
        add_aliens: [1],
        add_rockets: false,
        add_diamonds: false,
        add_rocks: true,
        diamonds_offset: false,
        rocks_offset: false,
    },
    {
        html: '<p>Some aliens may be <b>more likely to give you treasure than others.</b></p><p>That is, you may gather more treasure by choosing to trade more with some aliens than others.</p>',
        add_single_rocket_1: false,
        add_planets: false,
        add_aliens: true,
        add_rockets: false,
        add_diamonds: false,
        add_rocks: false,
        diamonds_offset: false,
        rocks_offset: false,
    },
    {
        html: '<p>The aliens never trade or talk with each other, so one alien\'s success does not affect the other aliens.</p>',
        add_single_rocket_1: false,
        add_planets: false,
        add_aliens: true,
        add_rockets: false,
        add_diamonds: false,
        add_rocks: false,
        diamonds_offset: false,
        rocks_offset: false,
    },
    {
        html: '<p>Your goal is to keep track of, and trade with, the aliens that are most likely to give you treasure.</p>',
        add_single_rocket_1: false,
        add_planets: false,
        add_aliens: true,
        add_rockets: false,
        add_diamonds: true,
        add_rocks: false,
        diamonds_offset: false,
        rocks_offset: false,
    },
];

const instructions_1a = reconstructInstructions(instructions_1a_pages);
instructions_1a.aliens = practice_info.aliens;
instructions_1a.planets = practice_info.planets;
instructions_1a.on_start = function on_start(trial) {
    // if first loop, include additional messages.
    if (jsPsych.data.get().filter({ quiz: 1 }).count() === 0) {
        trial.pages.unshift(
            "<p>We are now beginning the <b>Space Treasure</b> game.</p><p>Use the buttons below, or your keyboard's arrow keys, to<br>navigate the instructions.</p>",
            '<p>The instructions are broken into three short parts.</p><p>There will be a <b>quiz</b> at the end of each part, so please read carefully.</p>',
        );
        trial.add_single_rocket_1.unshift(false, false);
        trial.add_planets.unshift(false, false);
        trial.add_aliens.unshift(false, false);
        trial.add_rockets.unshift(false, false);
        trial.add_diamonds.unshift(false, false);
        trial.add_rocks.unshift(false, false);
        trial.diamonds_offset.unshift(false, false);
        trial.rocks_offset.unshift(false, false);
    }
};

// Define section 1 comprehension check.
const quiz_1 = {
    type: 'two-step-comprehension',
    prompts: [
        'To choose an alien to trade with, which keys do you use?',
        '<i>True</i> or <i>False</i>:&nbsp;Your goal is to figure out which aliens are most likely to give treasure.',
        '<i>True</i> or <i>False</i>:&nbsp;Some aliens may be more likely to give me treasue than others.',
        '<i>True</i> or <i>False</i>:&nbsp;An alien that is good to visit now will always be good to visit.',
    ],
    options: [
        ['a/d keys', '1/0 keys', 'left/right arrow keys'],
        ['True', 'False'],
        ['True', 'False'],
        ['True', 'False'],
    ],
    correct: [
        'left/right arrow keys',
        'True',
        'True',
        'False',
    ],
    data: { quiz: 1 },
};

const instructions_1a_help_node = {
    timeline: [{
        type: 'two-step-instructions',
        pages: [
            '<p>You did not answer all of the quiz questions correctly.</p><p>Please review the following instructions carefully.</p>',
        ],
        add_aliens: [false],
        add_rockets: [false],
        add_diamonds: [false],
        add_rocks: [false],
        aliens: practice_info.aliens,
    }],
    conditional_function() {
        if (jsPsych.data.get().filter({ quiz: 1 }).count() > 0) {
            return true;
        } else {
            return false;
        }
    },
};

const instructions_loop_1a = {
    timeline: [
        instructions_1a_help_node,
        instructions_1a,
        quiz_1,
    ],
    loop_function(data) {
        // Extract number of errors.
        const { num_errors } = data.values().slice(-1)[0];

        // Check if instructions should repeat.
        n_loops += 1;
        if (num_errors > max_errors && n_loops >= max_loops) {
            return false;
        } else if (num_errors > max_errors) {
            return true;
        } else {
            return false;
        }
    },
};
const instructions_loop_1a_noquiz = {
    timeline: [
        instructions_1a_help_node,
        instructions_1a,
        // quiz_1,
    ],
};

//---------------------------------------//
// Define instructions (section 1c)
//---------------------------------------//

// Define instructions screens.
const instructions_1b_node = {
    timeline: [{
        type: 'two-step-instructions',
        pages: [
            "<p>Let's see how this works for a few trials.</p><p>On the next screen, use the <b>left/right arrow keys</b> on your keyboard to choose an alien to trade with.</p>",
            // "<p><b>Hint:</b> The aliens will sometimes switch the side of the screen<br>they are on. The side an alien appears on does not change<br>how likely it is to give you treasure.</p>"
        ],
        add_aliens: [false, false],
        add_rockets: [false, false],
        add_diamonds: [false, false],
        add_rocks: [false, false],
        aliens: practice_info.aliens,
        data: { phase: 'instructions_1b' },
    }],
    conditional_function() {
        const n_trial = jsPsych.data.get().filter({ phase: 'instructions_1b' }).count();
        if (n_trial > 0) {
            return false;
        } else {
            return true;
        }
    },
};

// Initialize practice variables.

// Define section 1 practice
const practice_1b_node = {
    timeline: [
        {
            type: 'alien-practice',
            outcomes: [1, 1],
            instructions_text: '<p>Press the <b>left/right arrow keys</b> on your keyboard to choose an alien to trade with.</p>',
            feedback_text: '<p>Great job! The alien you picked gave you treasure! You should try to remember how often this alien gave you treasure.</p>',
            aliens: practice_info.aliens.slice(0, 2),
            planet_color: practice_info.planet_colors[0],
            ground_texture: practice_info.textures[0],
            choice_duration,
            feedback_duration: 5000,
            randomize: false,
        },
        {
            type: 'alien-practice',
            outcomes: [0, 0],
            instructions_text: '<p>Here are two new aliens on another planet.</p><p>Let\'s choose an alien again. Remember, press the <b>left/right arrow keys</b> on your keyboard to choose an alien to trade with.</p>',
            feedback_text: '<p>This time, you didn\'t get treasure. Remember, how often an alien gives you treasure may change over time.</p>',
            aliens: practice_info.aliens.slice(2, 4),
            planet_color: practice_info.planet_colors[1],
            ground_texture: practice_info.textures[1],
            choice_duration,
            feedback_duration: 5000,
            randomize: false,
        },
    ],
};

// Practice block (section 1c)
const instructions_loop_1b = {
    timeline: [
        instructions_1b_node,
        practice_1b_node,
    ],
};

// Define instructions screens.
const instructions_1c_node = {
    timeline: [{
        type: 'two-step-instructions',
        pages: [
            "<p>Great job! Now let's practice a bit more.</p><p>On the next screen, use the <b>left/right arrow keys</b> on your keyboard to choose an alien to trade with. You will have 10 chances to figure out which alien is more likely to give you treasure.</p>",
            "<p>This time, you won't see any reminders about what to press</p>",
            // "<p><b>Hint:</b> The aliens will sometimes switch the side of the screen<br>they are on. The side an alien appears on does not change<br>how likely it is to give you treasure.</p>"
        ],
        add_aliens: [false, false],
        add_rockets: [false, false],
        add_diamonds: [false, false],
        add_rocks: [false, false],
        aliens: practice_info.aliens,
        data: { phase: 'instructions_1c' },
    }],
    conditional_function() {
        const n_trial = jsPsych.data.get().filter({ phase: 'instructions_1c' }).count();
        if (n_trial > 0) {
            return false;
        } else {
            return true;
        }
    },
};

// Initialize practice variables.
const practice_1c_outcomes = [[0, 1], [1, 0], [0, 1], [0, 1], [0, 1], [0, 1], [1, 1], [0, 0], [0, 1], [0, 1]];
let practice_1c_counter = 0;

// Define section 1 practice
const practice_1c_node = {
    timeline: [{
        type: 'alien-practice',
        outcomes: [],
        aliens: practice_info.aliens.slice(0, 2),
        planet_color: practice_info.planet_colors[0],
        ground_texture: practice_info.textures[0],
        choice_duration,
        feedback_duration,
        randomize: false,
        on_start(trial) {
            const n_trial = (jsPsych.data.get().filter({ trial_type: 'alien-practice' }).count() - 2) % 10;
            trial.outcomes = practice_1c_outcomes[n_trial];
        },
        on_finish(data) {
            if (data.state_2_choice === 1) {
                practice_1c_counter += 1;
            } else {
                practice_1c_counter = 0;
            }
        },
    }],
    conditional_function() {
        // Query number of practice trials so far.
        const n_trial = jsPsych.data.get().filter({ trial_type: 'alien-practice' }).count() % 10;

        // If last three trials correct & trial number >=5, end.
        if (practice_1c_counter >= 3 && n_trial >= 5) {
            return false;
        } else {
            return true;
        }
    },
};

const practice_1c_help_node = {
    timeline: [{
        type: 'two-step-instructions',
        pages: [
            "<p>Seems like you're having trouble.</p><p>Remember, you are trying to find the alien that gives you treasure<br><b>most of the time</b>.</p>",
            "<p>Let's try again.</p><p>On the next screen, use the <b>left/right arrow keys</b> on your keyboard to choose an alien to trade with. You will have 10 more chances to figure out which alien is more likely to give you treasure.</p>",
        ],
        show_clickable_nav: true,
        button_label_previous: 'Prev',
        button_label_next: 'Next',
    }],
    conditional_function() {
        if (practice_1c_counter >= 3) {
            return false;
        } else {
            return true;
        }
    },
};

// Practice block (section 1c)
const instructions_loop_1c = {
    timeline: [
        instructions_1c_node, practice_1c_node, practice_1c_node, practice_1c_node,
        practice_1c_node, practice_1c_node, practice_1c_node, practice_1c_node,
        practice_1c_node, practice_1c_node, practice_1c_node, practice_1c_help_node,
    ],
    loop_function() {
        if (practice_1c_counter >= 3) {
            return false;
        } else {
            return true;
        }
    },
};

//---------------------------------------//
// Define instructions (section 2a)
//---------------------------------------//
// The purpose of this section is to introduce the “rocket ships” mechanic.
// The key pieces of information to communicate are:
//   - The two rocket ships
//   - Each rocket has one planet it is most likely to go to
//   - Probabilistic nature of transitions
//   - Keyboard keys for making choices

const instruction_pages_2a = [
    {
        html: '<p>Next, you will learn how to travel to the alien planets.</p>',
        add_planets: true,
        add_rockets: false,
        add_aliens: false,
        add_single_rocket_1: false,
        add_single_rocket_2: false,
        add_arrow_left: false,
        add_arrow_right: false,
        add_solar_storm: false,
    },
    {
        html: '<p>You will have to travel to the alien planets to visit the aliens and find treasure.</p>',
        add_planets: true,
        add_rockets: false,
        add_aliens: true,
        add_single_rocket_1: false,
        add_single_rocket_2: false,
        add_arrow_left: false,
        add_arrow_right: false,
        add_solar_storm: false,
    },
    {
        html: `<p>For example, if you want to visit one of the aliens on the <b><font color='${practice_info.planet_font_colors[0]}'>${practice_info.planet_names[0]}</font></b> planet, you will have to travel there first!</p>`,
        add_planets: [0],
        add_rockets: false,
        add_aliens: [0, 1],
        add_single_rocket_1: false,
        add_single_rocket_2: false,
        add_arrow_left: true,
        add_arrow_right: false,
        add_solar_storm: false,
    },
    {
        html: `<p>To visit a planet, you will pick a rocket ship to travel on.</p><p>Below are two example rocket ships to pick from:<br>the <b><font color='${practice_info.rocket_font_colors[0]}'>${practice_info.rocket_names[0]}</font></b> and <b><font color='${practice_info.rocket_font_colors[1]}'>${practice_info.rocket_names[1]}</font></b> rocket ships.</p>`,
        add_planets: false,
        add_rockets: true,
        add_aliens: false,
        add_single_rocket_1: false,
        add_single_rocket_2: false,
        add_arrow_left: false,
        add_arrow_right: false,
        add_solar_storm: false,
    },
    {
        html: '<p>You can identify the rocket by its color. But the color of the rocket does NOT tell you which color planet it goes to! Instead, you\'ll have to learn this from experience.</p>',
        add_planets: true,
        add_rockets: false,
        add_aliens: false,
        add_single_rocket_1: true,
        add_single_rocket_2: false,
        add_arrow_left: true,
        add_arrow_right: false,
        add_solar_storm: false,
    },
    {
        html: `<p>In this case, the <b><font color='${practice_info.rocket_font_colors[0]}'>${practice_info.rocket_names[0]}</font></b> rocket ship is programmed to fly to the <b><font color='${practice_info.planet_font_colors[0]}'>${practice_info.planet_names[0]}</font></b> planet.</p>`,
        add_planets: [0],
        add_rockets: [0],
        add_aliens: false,
        add_single_rocket_1: false,
        add_single_rocket_2: false,
        add_arrow_left: false,
        add_arrow_right: false,
        add_solar_storm: false,
    },
    {
        html: `<p>And the <b><font color='${practice_info.rocket_font_colors[1]}'>${practice_info.rocket_names[1]}</font></b> rocket ship is programmed to fly to the <b><font color='${practice_info.planet_font_colors[1]}'>${practice_info.planet_names[1]}</font></b> planet.</p>`,
        add_planets: [1],
        add_rockets: [1],
        add_aliens: false,
        add_single_rocket_1: false,
        add_single_rocket_2: false,
        add_arrow_left: false,
        add_arrow_right: false,
        add_solar_storm: false,
    },
    {
        html: '<p>To choose a rocket ship to travel on, you will use the</p><p><b>left/right arrow keys</b> on your keyboard.</p>',
        add_planets: false,
        add_rockets: true,
        add_aliens: false,
        add_single_rocket_1: false,
        add_single_rocket_2: false,
        add_arrow_left: false,
        add_arrow_right: false,
        add_solar_storm: false,
    },
    {
        html: '<p>If you want to travel to a certain planet, you should pick<br>the rocket ship that is programmed to take you there.</p>',
        add_planets: true,
        add_rockets: true,
        add_aliens: false,
        add_single_rocket_1: false,
        add_single_rocket_2: false,
        add_arrow_left: false,
        add_arrow_right: false,
        add_solar_storm: false,
    },
    {
        html: '<p>Each rocket ship has a planet it is programmed to fly to, and it will fly to that planet most of the time.</p>',
        add_planets: true,
        add_rockets: false,
        add_aliens: false,
        add_single_rocket_1: true,
        add_single_rocket_2: false,
        add_arrow_left: true,
        add_arrow_right: false,
        add_solar_storm: false,
    },
    {
        html: '<p>You can pick that rocket ship to visit the aliens at that planet.</p>',
        add_planets: [0],
        add_rockets: false,
        add_aliens: [0, 1],
        add_single_rocket_1: true,
        add_single_rocket_2: false,
        add_arrow_left: true,
        add_arrow_right: false,
        add_solar_storm: false,
    },
    {
        html: '<p>However, sometimes there are solar storms that will prevent the rocket from reaching its destination.</p><p>When this happens, the rocket will make an emergency landing at another planet instead.</p>',
        add_planets: true,
        add_rockets: false,
        add_aliens: false,
        add_single_rocket_1: true,
        add_single_rocket_2: false,
        add_arrow_left: false,
        add_arrow_right: true,
        add_solar_storm: true,
    },
    {
        html: '<p>When that happens, you will have the opportunity to trade with the aliens on that planet instead.</p>',
        add_planets: true,
        add_rockets: false,
        add_aliens: [2, 3],
        add_single_rocket_1: true,
        add_single_rocket_2: false,
        add_arrow_left: false,
        add_arrow_right: true,
        add_solar_storm: true,
    },
    {
        html: '<p>However, these storms are rare, so you should plan for a rocket to fly to the planet it is programmed to fly to.</p>',
        add_planets: true,
        add_rockets: true,
        add_aliens: false,
        add_single_rocket_1: false,
        add_single_rocket_2: false,
        add_arrow_left: false,
        add_arrow_right: false,
        add_solar_storm: false,
    },
];
const instructions_2a = reconstructInstructions(instruction_pages_2a);
instructions_2a.rocket_colors = practice_info.rocket_colors;
instructions_2a.aliens = practice_info.aliens;
instructions_2a.planets = practice_info.planets;
instructions_2a.on_start = function on_start(trial) {
    // if first loop, include additional messages.
    if (jsPsych.data.get().filter({ quiz: 2 }).count() === 0) {
        trial.pages.unshift(
            '<p>Great job! You figured out which alien was more likely to give you treasure (even though it may not have given you treasure every time).</p>',
        );
        trial.add_planets.unshift(false);
        trial.add_rockets.unshift(false);
        trial.add_aliens.unshift(false);
        trial.add_single_rocket_1.unshift(false);
        trial.add_single_rocket_2.unshift(false);
        trial.add_arrow_left.unshift(false);
        trial.add_arrow_right.unshift(false);
        trial.add_solar_storm.unshift(false);
    }
};

// Define section 1 comprehension check.
const quiz_2 = {
    type: 'two-step-comprehension',
    prompts: [
        'To choose a rocket ship to travel on, which keys do you use?',
        '<i>True</i> or <i>False</i>:&nbsp;&nbsp;Rocket ships will always travel to the same planets.',
        '<i>True</i> or <i>False</i>:&nbsp;&nbsp;Each rocket ship has a planet it will travel to most of the time.',
        '<i>True</i> or <i>False</i>:&nbsp;&nbsp;If there is a solar storm, you will land at another planet.',
        '<i>True</i> or <i>False</i>:&nbsp;&nbsp;Solar storms happen on most flights.',
    ],
    options: [
        ['a/d keys', '1/0 keys', 'left/right arrow keys'],
        ['True', 'False'],
        ['True', 'False'],
        ['True', 'False'],
        ['True', 'False'],
    ],
    correct: [
        'left/right arrow keys',
        'False',
        'True',
        'True',
        'False',
    ],
    data: { quiz: 2 },
};

const instructions_2a_help_node = {
    timeline: [{
        type: 'two-step-instructions',
        pages: [
            '<p>You did not answer all of the quiz questions correctly.</p><p>Please review the following instructions carefully.</p>',
        ],
        add_aliens: [false],
        add_rockets: [false],
        add_diamonds: [false],
        add_rocks: [false],
        aliens: practice_info.aliens,
    }],
    conditional_function() {
        if (jsPsych.data.get().filter({ quiz: 2 }).count() > 0) {
            return true;
        } else {
            return false;
        }
    },
};

const instructions_loop_2a = {
    timeline: [
        instructions_2a_help_node,
        instructions_2a,
        quiz_2,
    ],
    loop_function(data) {
        // Extract number of errors.
        const { num_errors } = data.values().slice(-1)[0];

        // Check if instructions should repeat.
        n_loops += 1;
        if (num_errors > max_errors && n_loops >= max_loops) {
            return false;
        } else if (num_errors > max_errors) {
            return true;
        } else {
            return false;
        }
    },
};
const instructions_loop_2a_noquiz = {
    timeline: [
        instructions_2a_help_node,
        instructions_2a,
        // quiz_2,
    ],
};

//---------------------------------------//
// Define instructions (section 2b)
//---------------------------------------//

const instructions_2b = {
    type: 'two-step-instructions',
    pages: [
        "<p>Now, let's practice 10 turns of the whole game.</p><p>On the next screen, use the <b>left/right arrow keys</b> on your keyboard to choose a rocket ship. Then, when you arrive at a planet, use the left/right arrow keys again to pick an alien.</p>",
        "<p><b>Remember:</b> a rocket ship will fly mostly to one planet,</p><p>but sometimes it'll take you to another planet!</p>",
        // '<p><b>Hint:</b> The rockets will sometimes switch the side of the screen<br>they are on. The side a rocket appears on does not change<br>how likely it is to go to a planet.</p>',
    ],
    add_aliens: [false, false, false],
    add_rockets: [true, true, true],
    add_diamonds: [false, false, false],
    add_rocks: [false, false, false],
    rocket_colors: practice_info.rocket_colors,
    aliens: practice_info.aliens,
};

// Define section 2 practice
const practice_2_transitions = [1, 1, 0, 1, 1, 1, 0, 0, 1, 1];
const practice_2_valid_responses_s1 = [
    ['arrowleft'],
    ['arrowright'],
    ['arrowleft'],
    ['arrowleft'],
    ['arrowleft', 'arrowright'],
    ['arrowleft', 'arrowright'],
    ['arrowleft', 'arrowright'],
    ['arrowleft', 'arrowright'],
    ['arrowleft', 'arrowright'],
    ['arrowleft', 'arrowright'],
];
const practice_2_rocket_instructions = [
    `For the first turn, pick the <b><font color='${practice_info.rocket_font_colors[0]}'>${practice_info.rocket_names[0]}</font></b> rocket ship. You can do this by pressing the <b>left arrow key</b> on your keyboard.`,
    `This time, pick the <b><font color='${practice_info.rocket_font_colors[1]}'>${practice_info.rocket_names[1]}</font></b> rocket ship. You can do this by pressing the <b>right arrow key</b> on your keyboard.`,
    `Pick the <b><font color='${practice_info.rocket_font_colors[0]}'>${practice_info.rocket_names[0]}</font></b> rocket ship again. You can do this by pressing the <b>left arrow key</b> on your keyboard.`,
    `Pick the <b><font color='${practice_info.rocket_font_colors[0]}'>${practice_info.rocket_names[0]}</font></b> rocket ship one last time.`,
    `This time, pick either the <b><font color='${practice_info.rocket_font_colors[0]}'>${practice_info.rocket_names[0]}</font></b> or <b><font color='${practice_info.rocket_font_colors[1]}'>${practice_info.rocket_names[1]}</font></b> rocket ship, depending on which set of aliens you want to trade with.`,
    `Pick the <b><font color='${practice_info.rocket_font_colors[0]}'>${practice_info.rocket_names[0]}</font></b> or <b><font color='${practice_info.rocket_font_colors[1]}'>${practice_info.rocket_names[1]}</font></b> rocket ship.`,
    null,
    null,
    null,
    null,
];
const practice_2_valid_responses_s2 = [
    ['arrowleft'],
    ['arrowright'],
    ['arrowleft'],
    ['arrowleft', 'arrowright'],
    ['arrowleft', 'arrowright'],
    ['arrowleft', 'arrowright'],
    ['arrowleft', 'arrowright'],
    ['arrowleft', 'arrowright'],
    ['arrowleft', 'arrowright'],
    ['arrowleft', 'arrowright'],
];
const practice_2_alien_instructions = [
    `We've arrived on the <b><font color='${practice_info.planet_font_colors[0]}'>${practice_info.planet_names[0]}</font></b> planet. Pick the alien on the left side of the screen to trade with him.`,
    `We've arrived on the <b><font color='${practice_info.planet_font_colors[1]}'>${practice_info.planet_names[1]}</font></b> planet. Pick the alien on the right side of the screen to trade with him.`,
    `A solar storm was detected, and we diverted to the <b><font color='${practice_info.planet_font_colors[1]}'>${practice_info.planet_names[1]}</font></b> planet instead of the <b><font color='${practice_info.planet_font_colors[0]}'>${practice_info.planet_names[0]}</font></b> planet! Not to worry, you can still trade with the aliens on this planet and learn about them. Pick the left alien this time.`,
    `We've arrived on the <b><font color='${practice_info.planet_font_colors[0]}'>${practice_info.planet_names[0]}</font></b> planet. Choose either the left or right alien to trade with. Don't forget, you've traded with both of them in before.`,
    'Choose either the left or right alien to trade with!',
    'Choose either the left or right alien to trade with!',
    null,
    null,
    null,
    null,
];
const practice_2_feedback_text = [
    '<p>Great job! The alien you picked gave you treasure! You should try to remember how often this alien gave you treasure.</p>',
    '<p>Great job! The alien you picked gave you treasure! You should try to remember how often this alien gave you treasure.</p>',
    '<p>This time you didn\'t get treasure. Remember, how often an alien gives you treasure may change over time.</p>',
    null,
    null,
    null,
    null,
    null,
    null,
    null,
];
const practice_2 = [];
for (let i = 0; i < practice_2_transitions.length; i += 1) {
    const trial = {
        type: 'two-step-trial',
        transition: practice_2_transitions[i],
        rocket_instructions: practice_2_rocket_instructions[i],
        alien_instructions: practice_2_alien_instructions[i],
        valid_responses_s1: practice_2_valid_responses_s1[i],
        valid_responses_s2: practice_2_valid_responses_s2[i],
        feedback_text: practice_2_feedback_text[i],
        outcomes: [
            (Math.random() < 0.85) ? 1 : 0,
            (Math.random() < 0.15) ? 1 : 0,
            (Math.random() < 0.15) ? 1 : 0,
            (Math.random() < 0.85) ? 1 : 0,
        ],
        rocket_colors: practice_info.rocket_colors,
        planet_colors: practice_info.planet_colors,
        aliens: practice_info.aliens,
        planets: practice_info.planets,
        ground_textures: practice_info.textures,
        ground_textures_rare: practice_info.textures,
        show_transition: true,
        choice_duration,
        feedback_duration,
        randomize_s1,
        randomize_s2,
        data: { trial: 0 },
        on_finish(data) {
            if (data.state_1_choice == null || data.state_2_choice == null) {
                data.missing = true;
            } else {
                data.missing = false;
            }
        },
    };
    // Make outcomes deterministic for first four trials
    if (i < 4) {
        trial.outcomes = [1, 0, 0, 1];
    }

    // Define looping node.
    const trial_node = {
        timeline: [trial],
        loop_function(data) {
            return data.values()[0].missing;
        },
    };

    practice_2.push(trial_node);
}

// Practice block (section 2b)
const instructions_loop_2b = {
    timeline: [
        instructions_2b,
        ...practice_2,
    ],
};

const instructions_2c = {
    type: 'two-step-instructions',
    pages: [
        "<p>For the rest of the game, you will be in hibernation during the flight. As a result, you won't see where the rocket ship is going.</p>",
        '<p>Like before, the autopilot will detect solar storms. If it detects one, it will detour to another planet in the galaxy.</p>',
        '<p>You can still tell where the rocket ship landed by looking at the planet and the aliens that you can trade with.</p>',
        "<p>Now, let's practice 5 trials with autopilot.</p><p>On the next screen, use the <b>left/right arrow keys</b> on your keyboard to choose a rocket ship. Then, when you arrive at a planet, use the left/right arrow keys again to pick an alien.</p>",
        "<p><b>Remember:</b> a rocket ship will fly mostly to one planet,</p><p>but sometimes it'll take you to another planet, even though you're asleep during the flight!</p>",
        // '<p><b>Hint:</b> The rockets will sometimes switch the side of the screen<br>they are on. The side a rocket appears on does not change<br>how likely it is to go to a planet.</p>',
    ],
    add_aliens: [false, false, false],
    add_rockets: [true, true, true],
    add_diamonds: [false, false, false],
    add_rocks: [false, false, false],
    rocket_colors: practice_info.rocket_colors,
    aliens: practice_info.aliens,
};

// Define section 2 practice
const practice_2c_transitions = [1, 1, 0, 0, 1];
const practice_2c_alien_instructions = [
    'You can tell where the rocket ship landed by looking at the planet and the aliens that you can trade with. In this case, we\'ve arrived at our intended planet. Pick one of the aliens to trade with.',
    'You arrived at your intended planet again. Pick one of the aliens to trade with.',
    'You encountered a solar storm! The rocket ship was diverted to another planet. Pick one of the aliens to trade with.',
    'For the rest of the game, you will have to learn which planet the rocket ship is most likely to fly to based on experience. Pick one of the aliens to trade with.',
    'Pick one of the aliens to trade with.',
];
const practice_2c = [];
for (let i = 0; i < practice_2c_transitions.length; i += 1) {
    const trial = {
        type: 'two-step-trial',
        alien_instructions: practice_2c_alien_instructions[i],
        outcomes: [
            (Math.random() < 0.85) ? 1 : 0,
            (Math.random() < 0.15) ? 1 : 0,
            (Math.random() < 0.15) ? 1 : 0,
            (Math.random() < 0.85) ? 1 : 0,
        ],
        transition: practice_2c_transitions[i],
        rocket_colors: practice_info.rocket_colors,
        planet_colors: practice_info.planet_colors,
        aliens: practice_info.aliens,
        planets: practice_info.planets,
        ground_textures: practice_info.textures,
        ground_textures_rare: practice_info.textures,
        show_transition: false,
        choice_duration,
        feedback_duration,
        randomize_s1,
        randomize_s2,
        data: { trial: 0 },
        on_finish(data) {
            if (data.state_1_choice == null || data.state_2_choice == null) {
                data.missing = true;
            } else {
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

    practice_2c.push(trial_node);
}

// Practice block (section 2b)
const instructions_loop_2c = {
    timeline: [
        instructions_2c,
        ...practice_2c,
    ],
};

//---------------------------------------//
// Define instructions (section 3)
//---------------------------------------//
// The purpose of this section is to make clear important aspects of the task mechanics.
// The key pieces of information to communicate are:
//   - Independence of drifts: how likely an alien is to give treasure is independent
//     of all other aliens
//   - Autocorrelation of drifts: a rewarding alien likely to stay rewarding
//   - State transitions: reminder that each rocket ship has a planet it is most likely
//     to end up at, and that a participant should remember this information to get to
//     the desired planet

const instructions_3a = {
    type: 'two-step-instructions',
    pages: [
        "<p>At the end of the game, the total amount of treasure you've collected</p><p>will be converted into a <b>performance bonus</b>.</p>",
        '<p>Your goal is to try and collect as much treasure as you can!</p>',
        'To help you collect as much treasure as possible, here are <b>3 hints.</b></p><p>Please read each hint carefully.</p>',
        '<p><b>Hint #1:</b> How likely an alien is to give you treasure will change over time, but this change will be slow. So you should remember which aliens are giving you treasure as an alien giving you treasure now is likely to continue giving you treasure for a while.</p>',
        '<p><b>Hint #2:</b> Whether you get treasure depends only on the alien you choose to trade with, <u>not</u> on what rocket ship brought you to that alien, or the order in which you choose aliens to trade with.</p>',
        '<p><b>Hint #3:</b> If there is an alien you want to trade with, remember to pick<br>the rocket ship that is most likely to take you to that alien’s planet.',

    ],
    add_aliens: [false, false, false, false, false, false, false],
    add_rockets: [false, false, false, false, false, false, false],
    add_diamonds: [false, false, false, false, false, false, false],
    add_rocks: [false, false, false, false, false, false, false],
    aliens: practice_info.aliens,
    on_start(trial) {
        // if first loop, include additional messages.
        if (jsPsych.data.get().filter({ quiz: 3 }).count() === 0) {
            trial.pages.unshift(
                '<p>Good job! We are almost finished with the instructions.</p><p>Before we start the real game, here are some final details.</p>',
            );
        }
    },
};

// Define section 1 comprehension check.
const quiz_3 = {
    type: 'two-step-comprehension',
    prompts: [
        '<i>True</i> or <i>False</i>:&nbsp;&nbsp;How likely an alien is to give you treasure changes slowly over time.',
        '<i>True</i> or <i>False</i>:&nbsp;&nbsp;How likely an alien is to give you treasure depends on the rocket ship you choose.',
        '<i>True</i> or <i>False</i>:&nbsp;&nbsp;The treasure you earn will affect your performance bonus.',
    ],
    options: [
        ['True', 'False'],
        ['True', 'False'],
        ['True', 'False'],
    ],
    correct: [
        'True',
        'False',
        'True',
    ],
    data: { quiz: 3 },
};

const instructions_3a_help_node = {
    timeline: [{
        type: 'two-step-instructions',
        pages: [
            '<p>You did not answer all of the quiz questions correctly.</p><p>Please review the following instructions carefully.</p>',
        ],
        add_aliens: [false],
        add_rockets: [false],
        add_diamonds: [false],
        add_rocks: [false],
        aliens: practice_info.aliens,
    }],
    conditional_function() {
        if (jsPsych.data.get().filter({ quiz: 3 }).count() > 0) {
            return true;
        } else {
            return false;
        }
    },
};

const instructions_loop_3a = {
    timeline: [
        instructions_3a_help_node,
        instructions_3a,
        quiz_3,
    ],
    loop_function(data) {
        // Extract number of errors.
        const { num_errors } = data.values().slice(-1)[0];

        // Check if instructions should repeat.
        n_loops += 1;
        if (num_errors > max_errors && n_loops >= max_loops) {
            return false;
        } else if (num_errors > max_errors) {
            return true;
        } else {
            return false;
        }
    },
};
const instructions_loop_3a_noquiz = {
    timeline: [
        instructions_3a_help_node,
        instructions_3a,
        // quiz_3,
    ],
};

//---------------------------------------//
// Define instructions timeline
//---------------------------------------//

// let rare_transition = false;
// eslint-disable-next-line no-unused-vars
// const CHOOSE_RARE_TRASITION = {
//     type: 'html-keyboard-response',
//     stimulus: '<p>For the next transition to be a common transition, press the "1" key. For a rare transition, press the "2" key.</p>',
//     choices: ['1', '2'],
// };

// Define section 2 practice
// eslint-disable-next-line no-unused-vars
const practice_demo_notransition = {
    timeline: [{
        type: 'two-step-trial',
        transition: 1,
        outcomes: [],
        rocket_colors: practice_info.rocket_colors,
        planet_colors: practice_info.planet_colors,
        aliens: practice_info.aliens,
        planets: practice_info.planets,
        ground_textures: practice_info.textures,
        ground_textures_rare: practice_info.textures,
        choice_duration: null,
        feedback_duration,
        randomize_s1: false,
        randomize_s2: false,
        show_transition: true,
        data: { trial: 0 },
        on_start(trial) {
            // define outcomes
            trial.outcomes = [
                (Math.random() < 0.85) ? 1 : 0,
                (Math.random() < 0.15) ? 1 : 0,
                (Math.random() < 0.15) ? 1 : 0,
                (Math.random() < 0.85) ? 1 : 0,
            ];
        },
        on_finish(data) {
            if (data.state_1_choice == null || data.state_2_choice == null) {
                data.missing = true;
            } else {
                data.missing = false;
            }
        },
    }],
    repetitions: 1,
    loop_function(data) {
        return data.values()[0].missing;
    },
};

// eslint-disable-next-line no-unused-vars
const practice_demo_transition = {
    timeline: [{
        type: 'two-step-trial',
        transition: 0,
        outcomes: [],
        rocket_colors: practice_info.rocket_colors,
        planet_colors: practice_info.planet_colors,
        aliens: practice_info.aliens,
        planets: practice_info.planets,
        ground_textures: practice_info.textures,
        ground_textures_rare: practice_info.textures,
        choice_duration: null,
        feedback_duration,
        randomize_s1: false,
        randomize_s2: false,
        show_transition: true,
        data: { trial: 0 },
        on_start(trial) {
            // define outcomes
            trial.outcomes = [
                (Math.random() < 0.85) ? 1 : 0,
                (Math.random() < 0.15) ? 1 : 0,
                (Math.random() < 0.15) ? 1 : 0,
                (Math.random() < 0.85) ? 1 : 0,
            ];
        },
        on_finish(data) {
            if (data.state_1_choice == null || data.state_2_choice == null) {
                data.missing = true;
            } else {
                data.missing = false;
            }
        },
    }],
    repetitions: 1,
    loop_function(data) {
        return data.values()[0].missing;
    },
};

// eslint-disable-next-line no-unused-vars
const practice_demo_notransition_hueshift = {
    timeline: [{
        type: 'two-step-trial',
        transition: 1,
        outcomes: [],
        rocket_colors: task_info_2.rocket_colors,
        planet_colors: task_info_2.planet_colors,
        planet_colors_rare: task_info_2.planet_colors_rare,
        aliens: task_info_2.aliens,
        aliens_rare: task_info_2.aliens_rare,
        planets: task_info_2.planets,
        ground_textures: task_info_2.textures,
        ground_textures_rare: task_info_2.textures_rare,
        choice_duration: null,
        feedback_duration,
        randomize_s1: false,
        randomize_s2: false,
        show_transition: true,
        data: { trial: 0 },
        on_start(trial) {
            // define outcomes
            trial.outcomes = [
                (Math.random() < 0.85) ? 1 : 0,
                (Math.random() < 0.15) ? 1 : 0,
                (Math.random() < 0.15) ? 1 : 0,
                (Math.random() < 0.85) ? 1 : 0,
            ];
        },
        on_finish(data) {
            if (data.state_1_choice == null || data.state_2_choice == null) {
                data.missing = true;
            } else {
                data.missing = false;
            }
        },
    }],
    repetitions: 1,
    loop_function(data) {
        return data.values()[0].missing;
    },
};
const practice_demo_transition_hueshift = {
    timeline: [{
        type: 'two-step-trial',
        transition: 0,
        outcomes: [],
        rocket_colors: task_info_2.rocket_colors,
        planet_colors: task_info_2.planet_colors,
        planet_colors_rare: task_info_2.planet_colors_rare,
        aliens: task_info_2.aliens,
        aliens_rare: task_info_2.aliens_rare,
        planets: task_info_2.planets,
        ground_textures: task_info_2.textures,
        ground_textures_rare: task_info_2.textures_rare,
        choice_duration: null,
        feedback_duration,
        randomize_s1: false,
        randomize_s2: false,
        show_transition: true,
        data: { trial: 0 },
        on_start(trial) {
            // define outcomes
            trial.outcomes = [
                (Math.random() < 0.85) ? 1 : 0,
                (Math.random() < 0.15) ? 1 : 0,
                (Math.random() < 0.15) ? 1 : 0,
                (Math.random() < 0.85) ? 1 : 0,
            ];
        },
        on_finish(data) {
            if (data.state_1_choice == null || data.state_2_choice == null) {
                data.missing = true;
            } else {
                data.missing = false;
            }
        },
    }],
    repetitions: 1,
    loop_function(data) {
        return data.values()[0].missing;
    },
};

// Define section 2 practice
// eslint-disable-next-line no-unused-vars
const practice_demo_noshow_notransition = {
    timeline: [{
        type: 'two-step-trial',
        transition: 1,
        outcomes: [],
        rocket_colors: practice_info.rocket_colors,
        planet_colors: practice_info.planet_colors,
        aliens: practice_info.aliens,
        planets: practice_info.planets,
        ground_textures: practice_info.textures,
        ground_textures_rare: practice_info.textures,
        choice_duration: null,
        feedback_duration,
        randomize_s1: false,
        randomize_s2: false,
        show_transition: false,
        data: { trial: 0 },
        on_start(trial) {
            // define outcomes
            trial.outcomes = [
                (Math.random() < 0.85) ? 1 : 0,
                (Math.random() < 0.15) ? 1 : 0,
                (Math.random() < 0.15) ? 1 : 0,
                (Math.random() < 0.85) ? 1 : 0,
            ];
        },
        on_finish(data) {
            if (data.state_1_choice == null || data.state_2_choice == null) {
                data.missing = true;
            } else {
                data.missing = false;
            }
        },
    }],
    repetitions: 1,
    loop_function(data) {
        return data.values()[0].missing;
    },
};
// eslint-disable-next-line no-unused-vars
const practice_demo_noshow_transition = {
    timeline: [{
        type: 'two-step-trial',
        transition: 0,
        outcomes: [],
        rocket_colors: practice_info.rocket_colors,
        planet_colors: practice_info.planet_colors,
        aliens: practice_info.aliens,
        planets: practice_info.planets,
        ground_textures: practice_info.textures,
        ground_textures_rare: practice_info.textures,
        choice_duration: null,
        feedback_duration,
        randomize_s1: false,
        randomize_s2: false,
        show_transition: false,
        data: { trial: 0 },
        on_start(trial) {
            // define outcomes
            trial.outcomes = [
                (Math.random() < 0.85) ? 1 : 0,
                (Math.random() < 0.15) ? 1 : 0,
                (Math.random() < 0.15) ? 1 : 0,
                (Math.random() < 0.85) ? 1 : 0,
            ];
        },
        on_finish(data) {
            if (data.state_1_choice == null || data.state_2_choice == null) {
                data.missing = true;
            } else {
                data.missing = false;
            }
        },
    }],
    repetitions: 1,
    loop_function(data) {
        return data.values()[0].missing;
    },
};
const practice_demo_noshow_notransition_hueshift = {
    timeline: [{
        type: 'two-step-trial',
        transition: 1,
        outcomes: [],
        rocket_colors: task_info_2.rocket_colors,
        planet_colors: task_info_2.planet_colors,
        planet_colors_rare: task_info_2.planet_colors_rare,
        aliens: task_info_2.aliens,
        aliens_rare: task_info_2.aliens_rare,
        planets: task_info_2.planets,
        ground_textures: task_info_2.textures,
        ground_textures_rare: task_info_2.textures_rare,
        choice_duration: null,
        feedback_duration,
        randomize_s1: false,
        randomize_s2: false,
        show_transition: false,
        data: { trial: 0 },
        on_start(trial) {
            // define outcomes
            trial.outcomes = [
                (Math.random() < 0.85) ? 1 : 0,
                (Math.random() < 0.15) ? 1 : 0,
                (Math.random() < 0.15) ? 1 : 0,
                (Math.random() < 0.85) ? 1 : 0,
            ];
        },
        on_finish(data) {
            if (data.state_1_choice == null || data.state_2_choice == null) {
                data.missing = true;
            } else {
                data.missing = false;
            }
        },
    }],
    repetitions: 1,
    loop_function(data) {
        return data.values()[0].missing;
    },
    // conditional_function() {
    //     const data = jsPsych.data.get().last(1).values()[0];
    //     if (jsPsych.pluginAPI.compareKeys(data.response, '2')) {
    //         return false;
    //     } else {
    //         return true;
    //     }
    // },
};
const practice_demo_noshow_transition_hueshift = {
    timeline: [{
        type: 'two-step-trial',
        transition: 0,
        outcomes: [],
        rocket_colors: task_info_2.rocket_colors,
        planet_colors: task_info_2.planet_colors,
        planet_colors_rare: task_info_2.planet_colors_rare,
        aliens: task_info_2.aliens,
        aliens_rare: task_info_2.aliens_rare,
        planets: task_info_2.planets,
        ground_textures: task_info_2.textures,
        ground_textures_rare: task_info_2.textures_rare,
        choice_duration: null,
        feedback_duration,
        randomize_s1: false,
        randomize_s2: false,
        show_transition: false,
        data: { trial: 0 },
        on_start(trial) {
            // define outcomes
            trial.outcomes = [
                (Math.random() < 0.85) ? 1 : 0,
                (Math.random() < 0.15) ? 1 : 0,
                (Math.random() < 0.15) ? 1 : 0,
                (Math.random() < 0.85) ? 1 : 0,
            ];
        },
        on_finish(data) {
            if (data.state_1_choice == null || data.state_2_choice == null) {
                data.missing = true;
            } else {
                data.missing = false;
            }
        },
    }],
    repetitions: 1,
    loop_function(data) {
        return data.values()[0].missing;
    },
    // conditional_function() {
    //     const data = jsPsych.data.get().last(2).values()[0];
    //     if (jsPsych.pluginAPI.compareKeys(data.response, '1')) {
    //         return false;
    //     } else {
    //         return true;
    //     }
    // },
};

// eslint-disable-next-line no-unused-vars
const INSTRUCTIONS = {
    timeline: [
        instructions_loop_1a,
        instructions_loop_1b,
        instructions_loop_1c,
        instructions_loop_2a,
        instructions_loop_2b,
        instructions_loop_2c,
        instructions_loop_3a,
    ],
};

// eslint-disable-next-line no-unused-vars
const INSTRUCTIONS_NOQUIZ = {
    timeline: [
        instructions_loop_1a_noquiz,
        instructions_loop_1b,
        instructions_loop_1c,
        instructions_loop_2a_noquiz,
        instructions_loop_2b,
        instructions_loop_2c,
        instructions_loop_3a_noquiz,
    ],
};
// eslint-disable-next-line no-unused-vars
const INSTRUCTIONS_NODEMO = {
    timeline: [
        instructions_loop_1a,
        // instructions_loop_1b,
        // instructions_loop_1c,
        instructions_loop_2a,
        // instructions_loop_2b,
        // instructions_loop_2c,
        instructions_loop_3a,
    ],
};
// eslint-disable-next-line no-unused-vars
const INSTRUCTIONS_NOQUIZ_NODEMO = {
    timeline: [
        instructions_loop_1a_noquiz,
        // instructions_loop_1c,
        instructions_loop_2a_noquiz,
        // instructions_loop_2b,
        // instructions_loop_2c,
        instructions_loop_3a_noquiz,
    ],
};

// eslint-disable-next-line no-unused-vars
const DEMO = {
    timeline: [
        // CHOOSE_RARE_TRASITION,
        practice_demo_notransition_hueshift,
        practice_demo_transition_hueshift,
    ],
    loop_function() {
        return true;
    },
};

// eslint-disable-next-line no-unused-vars
const DEMO_NOSHOW = {
    timeline: [
        practice_demo_noshow_notransition_hueshift,
        practice_demo_noshow_transition_hueshift,
    ],
    loop_function() {
        return true;
    },
};

//---------------------------------------//
// Define useful functions
//---------------------------------------//

// end experiment early if participant exceeds maximum instructions loops
// eslint-disable-next-line no-unused-vars
const end_experiment = {
    type: 'call-function',
    func() {
        if (n_loops >= max_loops) {
            low_quality = true;
            jsPsych.endExperiment();
        }
    },
};
