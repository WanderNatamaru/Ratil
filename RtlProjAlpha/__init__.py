from flask import Flask
app = Flask(__name__)
from . import main

"""
How to run this application using Flask:
    *Note: Before even running it, make sure to install the virtual environment. To do that, go into the project folder in CMD, and type: "py -3 -m venv .venv". Then, install flask by activating virtual environment (as seen in step 2) and type: "pip install Flask"
    
    1. In CMD, make sure to go to the project folder
    2. To activate the virtual environment, type:
        .venv\Scripts\activate
    3. Go back to the folder that holds the project folder, and type:
        set FLASK_APP=flaskproject
        set FLASK_ENV=development
    4. Then, run the application by typing:
        flask run
    5. To get out of the virtual environment, type:
        deactivate
        
    Debugging Tips:
        Sometimes, "from flask import flask" won't work, so try CTRL + SHIFT + P and change the Python interpreter to .venv
        Sometimes, summarizer.py can't detect the sumy import. Make sure to install using "python -m pip install sumy".
"""