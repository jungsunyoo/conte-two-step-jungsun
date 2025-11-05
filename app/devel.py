from flask import (Blueprint, redirect, render_template, request, session, url_for)
import os

## Define root directory.
ROOT_DIR = os.path.dirname(os.path.realpath(__file__))

## Initialize blueprint.
bp = Blueprint('devel', __name__)

development = os.environ.get('FLASK_ENV') == 'development'

@bp.route('/devel', methods=['GET', 'POST'])
def render_devel():
    if development:
        if request.method == 'POST':
            # Collect form data
            do_fullscreen = 'fullscreen' in request.form
            mode = request.form.get('mode')
            do_instructions = 'instructions' in request.form
            do_quiz = 'quiz' in request.form
            do_demos = 'demos' in request.form
            do_block_1 = 'block_1' in request.form
            do_block_2 = 'block_2' in request.form
            do_block_3 = 'block_3' in request.form
            do_block_4 = 'block_4' in request.form

            args = {
                'do_fullscreen': do_fullscreen,
                'mode': mode,
                'do_instructions': do_instructions,
                'do_quizzes': do_quiz,
                'do_demos': do_demos,
                'do_block_1': do_block_1,
                'do_block_2': do_block_2,
                'do_block_3': do_block_3,
                'do_block_4': do_block_4,
            }
            print(args)

            return render_template('experiment.html', devel=True, do_fullscreen=do_fullscreen, mode=mode, do_instructions=do_instructions, do_quiz=do_quiz, do_demos=do_demos,
                                   do_block_1=do_block_1, do_block_2=do_block_2, do_block_3=do_block_3, do_block_4=do_block_4)

        else:
            return render_template('devel_options.html')
    else:
        return "<p>Unauthorized</p>"