
export function debounce(callback, delay = 500) {
    let timer;

    function debounced(...args) {
        clearTimeout(timer);

        timer = setTimeout(() => {
            callback(...args);
        }, delay);
    }

    debounced.cancel = function () {
        clearTimeout(timer);
    };

    return debounced;
}
