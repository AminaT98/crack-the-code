var player = 0;

const regex = /^[0-9]$/;

document.addEventListener('keydown', enter);

var d = 0;
var trial = '';
var gameOver = false;


// Allow only digits in the secret number inputs
document.querySelectorAll('#p1, #p2').forEach(input => {
    input.addEventListener('input', function () {
        this.value = this.value.replace(/[^0-9]/g, '').slice(0, 4);
    });
});


function next_round() {

    const e = document.createElement('div');
    e.setAttribute('class', 'guess');

    const h = document.createElement('div');
    h.setAttribute('class', 'hints');

    const p = document.createElement('div');
    p.setAttribute('class', 'p');

    const i = document.createElement('div');
    i.setAttribute('class', 'i');

    h.appendChild(p);
    h.appendChild(i);

    const d1 = document.createElement('div');
    const d2 = document.createElement('div');
    const d3 = document.createElement('div');
    const d4 = document.createElement('div');

    d1.setAttribute('class', 'digit');
    d2.setAttribute('class', 'digit');
    d3.setAttribute('class', 'digit');
    d4.setAttribute('class', 'digit');

    e.appendChild(d1);
    e.appendChild(d2);
    e.appendChild(d3);
    e.appendChild(d4);


    const e1 = document.createElement('div');
    e1.setAttribute('class', 'guess');

    const h1 = document.createElement('div');
    h1.setAttribute('class', 'hints');

    const p1 = document.createElement('div');
    p1.setAttribute('class', 'p');

    const i1 = document.createElement('div');
    i1.setAttribute('class', 'i');

    h1.appendChild(p1);
    h1.appendChild(i1);

    const dd1 = document.createElement('div');
    const dd2 = document.createElement('div');
    const dd3 = document.createElement('div');
    const dd4 = document.createElement('div');

    dd1.setAttribute('class', 'digit');
    dd2.setAttribute('class', 'digit');
    dd3.setAttribute('class', 'digit');
    dd4.setAttribute('class', 'digit');

    e1.appendChild(dd1);
    e1.appendChild(dd2);
    e1.appendChild(dd3);
    e1.appendChild(dd4);


    document.querySelector('.trials1').appendChild(h);
    document.querySelector('.trials1').appendChild(e);

    document.querySelector('.trials2').appendChild(h1);
    document.querySelector('.trials2').appendChild(e1);
}


function hide(eye, p) {

    if (eye.src.split('/').pop() === 'Eye.svg') {

        eye.setAttribute('src', 'assets/Eye off.svg');

        if (p === 0) {
            document.getElementById('p1').style.visibility = 'hidden';
        } else {
            document.getElementById('p2').style.visibility = 'hidden';
        }

    } else {

        eye.setAttribute('src', 'assets/Eye.svg');

        if (p === 0) {
            document.getElementById('p1').style.visibility = 'visible';
        } else {
            document.getElementById('p2').style.visibility = 'visible';
        }
    }
}


function whichplayer() {

    let el;
    let number;

    if (player === 0) {

        const guesses = document.querySelectorAll('.trials1 .guess');

        el = guesses[guesses.length - 1];

        number = document.getElementById('p2').value;

    } else {

        const guesses = document.querySelectorAll('.trials2 .guess');

        el = guesses[guesses.length - 1];

        number = document.getElementById('p1').value;
    }

    return { el, number };
}


function enter(event) {

    if (gameOver) return;

    // Ignore keyboard events from the secret number inputs
    if (event.target.matches('input')) return;

    const p1 = document.getElementById('p1').value;
    const p2 = document.getElementById('p2').value;

    // Both players must enter exactly four digits
    if (!/^\d{4}$/.test(p1) || !/^\d{4}$/.test(p2)) return;

    const { el, number } = whichplayer();

    const key = event.key;


    // Enter
    if (key === 'Enter') {

        if (trial.length === 4) {
            check(number, trial, el);
        }

        return;
    }


    // Backspace
    if (key === 'Backspace' && d > 0) {

        d--;

        trial = trial.slice(0, -1);

        el.getElementsByClassName('digit')[d].textContent = '';

        return;
    }


    // Digits only
    if (regex.test(key) && d < 4) {

        el.getElementsByClassName('digit')[d].textContent = key;

        trial += key;

        d++;
    }
}


function showWinner() {

    const modal = document.createElement('div');
    modal.className = 'modal';

    modal.innerHTML = `
        <div class="modal-content">
            <h2>Congratulations!</h2>
            <p>Player ${player + 1} wins!</p>
            <img src="assets/leo-celebrate-gif.webp" alt="Winner"><br>
            <button onclick="location.reload()">Play Again</button>
        </div>
    `;

    document.body.appendChild(modal);
}

function check(number, guess, el) {

    let e = 0;
    let r = 0;

    const remaining = number.split('');


    // First: count digits in the correct position
    for (let i = 0; i < guess.length; i++) {

        if (guess[i] === number[i]) {

            e++;
            r++;

            remaining[i] = null;
        }
    }


    // Second: count digits in the wrong position
    for (let i = 0; i < guess.length; i++) {

        if (guess[i] !== number[i]) {

            const index = remaining.indexOf(guess[i]);

            if (index !== -1) {

                e++;

                remaining[index] = null;
            }
        }
    }


    // Display hints
    el.previousElementSibling.querySelector('.p').textContent = e;

    el.previousElementSibling.querySelector('.i').textContent = r;


    // Check winner
    if (r === 4) {

        gameOver = true;

        showWinner();

        return;
    }


    // Reset current guess
    d = 0;
    trial = '';


    // Switch players
    if (player === 0) {

        player = 1;

        document.getElementById('order2').innerHTML = 'Play!';

        document.getElementById('order1').innerHTML = 'Stop!';

    } else {

        player = 0;

        document.getElementById('order1').innerHTML = 'Play!';

        document.getElementById('order2').innerHTML = 'Stop!';
    }
}


