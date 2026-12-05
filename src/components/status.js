
const statusMessage = document.querySelector('#status-message');

export function showStatus(type, title, description = '') {
    statusMessage.replaceChildren();
    statusMessage.className = `status-message ${type}`;

    if (type === 'loading') {
        const spinner = document.createElement('div');
        spinner.className = 'loading-spinner';
        spinner.setAttribute('aria-hidden', 'true');

        statusMessage.appendChild(spinner);
    }

    const heading = document.createElement('h3');
    heading.className = 'status-title';
    heading.textContent = title;

    const text = document.createElement('p');
    text.className = 'status-description';
    text.textContent = description;

    statusMessage.append(heading, text);
}

export function clearStatus() {
    statusMessage.replaceChildren();
    statusMessage.className = 'status-message';
}
