let btnAdd = document.getElementById("btnAdd")
let infoContent = document.getElementById("infoContent")

btnAdd.addEventListener('click', function() {
    if(btnAdd.value == "-") {
        btnAdd.value = "+"
        infoContent.style.opacity = "0"
    } else {
        btnAdd.value = "-"
        infoContent.style.opacity = "1"
    }
});

let burger = document.getElementById("burger");
let mainScreen = document.getElementById("mainScreen");
let bg = document.getElementById("bg");
let footer = document.getElementById("footer");
let list = document.getElementById("list");
let navs = document.getElementById("navs");
let log = document.getElementById('logo')

burger.addEventListener('click', function() {
    if(burger.src.includes('burger.svg')) {
        burger.src = "./icons/close.svg";
        mainScreen.classList.add('none');
        bg.classList.add('none');
        footer.classList.add('none');
        list.classList.add('block')
        navs.classList.add('nav2')
        navs.classList.remove('nav')
        log.classList.add('none')
        log.classList.remove('logo')
       
    } else {
        burger.src = "./icons/burger.svg";
        mainScreen.classList.remove('none');
        bg.classList.remove('none');
        footer.classList.remove('none');
        navs.classList.remove('nav2')
        navs.classList.add('nav')
        log.classList.add('logo')
        log.classList.remove('none')
        list.classList.remove('block')
    }
});


async function loadProjectNews() {
    const container = document.getElementById('news-container');
    
    try {
        const response = await fetch('/news/news.json'); 
        const newsData = await response.json();

        const latestNews = newsData
            .sort((a, b) => new Date(b.Date) - new Date(a.Date))
            .slice(0, 4);

        container.innerHTML = '';

        latestNews.forEach(item => {
            const formattedDate = item.Date.split('-').reverse().join('.');

            const card = `
                <div class="newsCard">
                    <img class="newsImg" src="${item.Image}" alt="${item.Title}" />
                    <h5>${item.Title}</h5>
                    <p>${item.Description}</p>
                    <div class="newsFlex newsBetween">
                        <div class="newsFlex">
                            <img class="data" src="./icons/data.svg" alt="Date Icon" />
                            <p>${formattedDate}</p>
                        </div>
                        <div class="newsFlex moreRead">
                            <a href="${item.Link}" target="_blank">Читати далі</a>
                            <img class="arrow" src="./icons/arrow.svg" alt="Arrow" />
                        </div>
                    </div>
                </div>
            `;
            container.innerHTML += card;
        });
    } catch (error) {
        console.error('Помилка завантаження новин:', error);
        container.innerHTML = '<p style="color: white;">Тимчасово не вдалося завантажити новини :(</p>';
    }
}

document.addEventListener('DOMContentLoaded', loadProjectNews);