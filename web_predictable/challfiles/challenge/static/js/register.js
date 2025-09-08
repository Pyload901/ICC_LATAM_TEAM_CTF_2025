const form      = document.getElementById('form');
const alerts    = document.getElementById('alerts');

const flash = (message, level) => {
    alerts.innerHTML += `
        <div class="alert alert-${level}" role="alert">
            <button type="button" id="closeAlert" class="close" data-dismiss="alert" aria-label="Close"><span aria-hidden="true">&times;</span></button>
            <strong>${message}</strong>
        </div>
    `;
    
    setTimeout(() => {
        document.getElementById('closeAlert').click();
    }, 3000);
};

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const registrationData = {
        email: email,
        password: password
    };

    fetch('/api/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(registrationData)
    })
    .then(resp => resp.json())
    .then(resp => {
        flash(resp.message, resp.success ? 'success' : 'danger');
        if (resp.success) window.location.href = '/login';
    })
    .catch((error) => {
        console.error('Error:', error);
    });
});