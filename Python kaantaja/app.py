from flask import Flask, jsonify 
import json
from pathlib import Path
app = Flask(__name__)

@app.route('/translate/<word>')
def translate(word):

    dictionary_path = Path(__file__).parent / 'dictionary.json'
    with open(dictionary_path, 'r', encoding='utf-8') as file:
        dictionary = json.load(file)
        
    word = word.lower()

    if word in dictionary:
        return jsonify({
            "English": word,
            "Finnish": dictionary[word]
        })

    else:
        return jsonify({
        "error": "Word not found"
        }), 404

    
if __name__ == '__main__':
    app.run(host='127.0.0.1', port=3000, debug=True)