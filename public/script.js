document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('scheduleContainer');
    const categorySearchInput = document.getElementById('categorySearch');
    let allTalks = [];

    const eventSchedule = [
        { time: '10:00 AM - 11:00 AM', type: 'talk', talkId: 'talk1' },
        { time: '11:00 AM - 11:10 AM', type: 'break', title: 'Transition Break' },
        { time: '11:10 AM - 12:10 PM', type: 'talk', talkId: 'talk2' },
        { time: '12:10 PM - 12:20 PM', type: 'break', title: 'Transition Break' },
        { time: '12:20 PM - 01:20 PM', type: 'talk', talkId: 'talk3' },
        { time: '01:20 PM - 02:20 PM', type: 'break', title: 'Lunch Break' },
        { time: '02:20 PM - 03:20 PM', type: 'talk', talkId: 'talk4' },
        { time: '03:20 PM - 03:30 PM', type: 'break', title: 'Transition Break' },
        { time: '03:30 PM - 04:30 PM', type: 'talk', talkId: 'talk5' },
        { time: '04:30 PM - 04:40 PM', type: 'break', title: 'Transition Break' },
        { time: '04:40 PM - 05:40 PM', type: 'talk', talkId: 'talk6' }
    ];

    async function fetchTalks() {
        try {
            const response = await fetch('/api/talks');
            allTalks = await response.json();
            renderSchedule(allTalks);
        } catch (error) {
            console.error('Error fetching talks:', error);
            scheduleContainer.innerHTML = '<p>Failed to load schedule. Please try again later.</p>';
        }
    }

    function renderSchedule(talksToDisplay) {
        scheduleContainer.innerHTML = ''; // Clear previous schedule

        eventSchedule.forEach(item => {
            if (item.type === 'talk') {
                const talk = talksToDisplay.find(t => t.id === item.talkId);
                if (talk) {
                    const talkCard = document.createElement('div');
                    talkCard.classList.add('talk-card');
                    talkCard.innerHTML = `
                        <p class="time">${item.time}</p>
                        <h3>${talk.title}</h3>
                        <p class="speakers"><strong>Speakers:</strong> ${talk.speakers.join(', ')}</p>
                        <p class="category"><strong>Category:</strong> ${talk.category.join(', ')}</p>
                        <p class="description">${talk.description}</p>
                    `;
                    scheduleContainer.appendChild(talkCard);
                }
            } else if (item.type === 'break') {
                const breakCard = document.createElement('div');
                breakCard.classList.add('break-card');
                breakCard.innerHTML = `
                    <p class="time">${item.time}</p>
                    <h3>${item.title}</h3>
                `;
                scheduleContainer.appendChild(breakCard);
            }
        });
    }

    categorySearchInput.addEventListener('input', (event) => {
        const searchTerm = event.target.value.toLowerCase();
        const filteredTalks = allTalks.filter(talk =>
            talk.category.some(cat => cat.toLowerCase().includes(searchTerm))
        );
        renderSchedule(filteredTalks);
    });

    fetchTalks();
});
