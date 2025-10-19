let registration = null;
function register_service_worker() {
    if ('serviceWorker' in navigator) {
        window.navigator.serviceWorker.register('sw.js', 
          { scope: './' })
            .then(res => {
                registration = res;
                console.log("Service Worker Registrado Correctamente.");
            })
            .catch(err => {
                console.log("No se pudo registrar el service worker.");
            });
    }
}

function unregister_service_worker() {
    navigator.serviceWorker.getRegistrations()
        .then(registrations => {
            registrations.forEach(registration => {
                registration.unregister();
                console.log("Service Worker no registrado.");
            })
        })
        .catch(err => {
            console.log("No pudimos registrar el Service Worker.");
        });
}

window.addEventListener('click', () => {
    fetch('obj.png')
    .then(res => console.log('Desde script.js: ', res));
}); 
register_service_worker();
//unregister_service_worker();