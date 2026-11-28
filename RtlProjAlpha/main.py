from . import app
from flask import render_template, request, redirect, url_for, jsonify

@app.route('/')
def index():
    return render_template(
        'index.html'
    )

@app.route('/timer')
def timer():
    return render_template(
        'timer.html'
    )