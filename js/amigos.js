// ELEMENTOS DEL HTML

const form = document.getElementById('friend-form');
const friendList = document.getElementById('friend-list');
const emptyState = document.getElementById('empty-state');
const friendCount = document.getElementById('friend-count');
const formMessage = document.getElementById('form-message');

const nameInputs = [
    document.getElementById('first-name'),
    document.getElementById('last-name')
];

const emailInput = document.getElementById('email');

// LISTA DE AMIGOS GUARDADOS

let amigos = JSON.parse(localStorage.getItem('amigos')) || [];

// MOSTRAR LOS AMIGOS

function mostrarAmigos() {

    friendList.innerHTML = '';

    emptyState.hidden = amigos.length > 0;

    amigos.forEach((amigo) => {

        const item = document.createElement('li');
        const initials = document.createElement('span');
        const details = document.createElement('span');
        const fullName = document.createElement('strong');
        const emailText = document.createElement('span');

        item.className = 'flex items-center gap-3 py-3 border-b border-[#eee8e0]';
        initials.className = 'w-[42px] h-[42px] rounded-full bg-[#e9d6c4] text-[#76563f] flex justify-center items-center font-bold text-sm shrink-0';
        details.className = 'flex flex-col min-w-0';
        fullName.className = 'text-sm font-bold';
        emailText.className = 'text-xs text-[#92877d] break-all';

        initials.textContent = (
            amigo.nombre.charAt(0) + amigo.apellido.charAt(0)
        ).toUpperCase();

        initials.setAttribute('aria-hidden', 'true');

        fullName.textContent = `${amigo.nombre} ${amigo.apellido}`;
        emailText.textContent = amigo.email;

        details.append(fullName, emailText);
        item.append(initials, details);

        friendList.append(item);

    });

    friendCount.textContent = amigos.length;
}

// GUARDAR AMIGOS AL ENVIAR EL FORMULARIO

form.addEventListener('submit', (event) => {

    event.preventDefault();

    const nombre = nameInputs[0].value.trim();
    const apellido = nameInputs[1].value.trim();
    const email = emailInput.value.trim();

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const amigo = {
        nombre: nombre,
        apellido: apellido,
        email: email
    };

    amigos.push(amigo);

    localStorage.setItem('amigos', JSON.stringify(amigos));

    mostrarAmigos();

    form.reset();

    formMessage.textContent = '¡Amigo agregado correctamente!';

});

// MOSTRAR LOS AMIGOS AL ABRIR LA PÁGINA

mostrarAmigos();