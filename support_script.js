// FAQ Accordion
document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const answer = button.nextElementSibling;
        const arrow = button.querySelector('.arrow-icon');

        document.querySelectorAll('.faq-answer.open').forEach(open => {
            if (open !== answer) {
                open.classList.remove('open');
                open.previousElementSibling.querySelector('.arrow-icon').classList.remove('rotate');
            }
        });

        answer.classList.toggle('open');
        arrow.classList.toggle('rotate');
    });
});

// Search Filter
function simulateSearch() {
    const query = document.getElementById('supportSearch').value.toLowerCase().trim();
    const items = document.querySelectorAll('.faq-item');
    const searchOutput = document.getElementById('searchOutput');
    const noResults = document.getElementById('noResults');
    let count = 0;

    if (query.length < 3) {
        items.forEach(i => i.style.display = 'block');
        searchOutput.classList.add('hidden');
        noResults.classList.add('hidden');
        return;
    }

    items.forEach(item => {
        const q = item.querySelector('.faq-question span').textContent.toLowerCase();
        const a = item.querySelector('.faq-answer p').textContent.toLowerCase();

        if (q.includes(query) || a.includes(query)) {
            item.style.display = 'block';
            count++;
        } else {
            item.style.display = 'none';
        }
    });

    if (count > 0) {
        searchOutput.textContent = `Showing ${count} result(s) for "${query}"`;
        searchOutput.classList.remove('hidden');
        noResults.classList.add('hidden');
    } else {
        searchOutput.classList.add('hidden');
        noResults.classList.remove('hidden');
    }
}

// Custom Modal
function alertMessage(message) {
    const modal = `
        <div id="customModal">
            <div class="bg-white rounded-lg p-6 max-w-sm shadow-xl">
                <h4 class="text-xl font-bold text-indigo-600 mb-4">Support Message</h4>
                <p class="text-gray-700 mb-6">${message}</p>
                <button onclick="document.getElementById('customModal').remove()" 
                    class="w-full py-2 bg-indigo-600 text-white rounded-lg">Close</button>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML("beforeend", modal);
}
