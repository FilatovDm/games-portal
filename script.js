document.addEventListener('DOMContentLoaded', () => {
    const gamesGrid = document.getElementById('games-grid');

    async function loadGames() {
        try {
            const response = await fetch('games.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            renderGames(data.games);
        } catch (error) {
            console.error("Could not load games catalog:", error);
            gamesGrid.innerHTML = `<div class="loading" style="color: #ef4444;">Ошибка загрузки каталога игр.</div>`;
        }
    }

    function renderGames(games) {
        gamesGrid.innerHTML = ''; // Clear loading text

        if (games.length === 0) {
            gamesGrid.innerHTML = `<div class="loading">Игр пока нет.</div>`;
            return;
        }

        games.forEach(game => {
            const card = document.createElement('div');
            card.className = 'game-card';
            
            let tagsHtml = game.tags.map(tag => `<span class="tag">${tag}</span>`).join('');
            
            let actionsHtml = `<a href="${game.webUrl}" class="btn btn-play">Играть сейчас</a>`;
            
            if (game.platforms.android) {
                actionsHtml += `<a href="${game.platforms.android}" class="btn btn-android" target="_blank">Скачать для Android</a>`;
            }
            
            if (game.platforms.ios) {
                actionsHtml += `<a href="${game.platforms.ios}" class="btn btn-ios" target="_blank">Установить для iOS</a>`;
            }

            card.innerHTML = `
                <img src="${game.thumbnail}" alt="${game.title}" class="game-thumbnail" loading="lazy">
                <div class="game-info">
                    <h3 class="game-title">${game.title}</h3>
                    <div class="game-tags">${tagsHtml}</div>
                    <p class="game-description">${game.description}</p>
                    <div class="game-actions">
                        ${actionsHtml}
                    </div>
                </div>
            `;
            
            gamesGrid.appendChild(card);
        });
    }

    loadGames();
});
