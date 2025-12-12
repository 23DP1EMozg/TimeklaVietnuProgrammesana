const modeButton = document.getElementById('modeButton')
const currentTheme = localStorage.getItem('theme')
const burgerMenu = document.querySelector('.burger-menu');
const navLinks = document.querySelector('.nav-links');
const dropdown = document.querySelector('.dropdown');

if(currentTheme === 'dark'){
    document.documentElement.setAttribute('data-theme', 'dark');
}

modeButton.addEventListener('click', () => {
    if(document.documentElement.getAttribute('data-theme') === 'dark'){
        document.documentElement.removeAttribute('data-theme')
        localStorage.setItem('theme', 'light')
    }else{
        document.documentElement.setAttribute('data-theme', 'dark')
        localStorage.setItem('theme', 'dark')
    }
})


const showPopup = (type, msg) => {
    let color = type === 'error' ? "#b04a41" : "#41b068"
    const popup = document.getElementById('popup')
    popup.style.backgroundColor = color
    popup.textContent = msg
    popup.style.display = 'grid'
    popup.style.animation = 'moveLeft 0.3s linear'

    setTimeout(() => {
        popup.style.animation = 'moveRight 0.3s linear'
        setTimeout(() => {
            popup.style.display = 'none'
        }, 290)
    }, 3000)


}

const nameInput = document.getElementById('name')
const emailInput = document.getElementById('email')
const subjectInput = document.getElementById('subject')
const messageInput = document.getElementById('message')
const emailRegex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
document.getElementById('email-form').addEventListener('submit', (e) => {
    e.preventDefault()
    if(
        nameInput.value.trim() === "" ||
        emailInput.value.trim() === "" ||
        subjectInput.value.trim() === "" ||
        messageInput.value.trim() === ""
    ){
        showPopup('error', "Nevar atstāt laukus tukšus")
        return
    }else if(!emailInput.value.toLowerCase().match(emailRegex)){
        showPopup('error', 'Nederīgs ēpasts')
        return
    }

    showPopup('success', "Ēpasts veiksmīgi aizsūtīts!")


})

const cardsData = [
    {
        title: "Portatīvais dators",
        desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda, iusto sed officia, enim, voluptatem alias commodi a ab excepturi architecto culpa odit exercitationem voluptates adipisci? Adipisci id dolor incidunt repellendus!",
        img: 'laptop.png'
    },
        {
        title: "Datorpele",
        desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda, iusto sed officia, enim, voluptatem alias commodi a ab excepturi architecto culpa odit exercitationem voluptates adipisci? Adipisci id dolor incidunt repellendus!",
        img: 'mouse.png'    
    },
        {
        title: "Tastatūra",
        desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda, iusto sed officia, enim, voluptatem alias commodi a ab excepturi architecto culpa odit exercitationem voluptates adipisci? Adipisci id dolor incidunt repellendus!",
        img: 'keyboard.png'    
    }
]

const searchForCards = (query) => {
    renderCards(cardsData.filter(c => c.title.toLowerCase().includes(query.toLowerCase())))
}

const renderCards = (arr) => {
    document.getElementById('container').innerHTML = ""
    arr.forEach(card => {
        document.getElementById('container').innerHTML += `
            <div class="card">
                <div class="card-top">
                    <span>${card.title}</span>
                </div>
                <div class="card-image" style="background-image: url(src/assets/${card.img}"></div>
                <div class="card-desc">
                    ${card.desc}
                </div>
                <div class="card-bottom">
                    <button>Skatīt</button>
                </div>
            </div>
        `
    })
}


const sort = (e) => {
    const currentSort = e.target.getAttribute('sort')
    let arr = []
    if(currentSort === '-'){
        e.target.textContent = "A-Z"
         arr = [...cardsData]
        arr.sort((a, b) => {
           if (a.title < b.title) {
                return -1;
            }
            if (a.title > b.title) {
                return 1;
            }
            return 0;
        })
        e.target.classList.remove('sort-1   ')
        e.target.classList.toggle('sort-2')
        e.target.setAttribute('sort', "a-z")
        renderCards(arr)
    }else if(currentSort === 'a-z'){
        e.target.textContent = "Z-A"
        arr = [...cardsData]
        arr.sort((a,b) => {
            if(a.title > b.title){
                return -1
            }
            if(a.title < b.title){
                return 1;
            }
            return 0
        })
        e.target.setAttribute('sort', 'z-a')
        renderCards(arr)
    }else if(currentSort === 'z-a'){
        e.target.textContent = "A-Z"
        e.target.classList.remove('sort-2')
        e.target.classList.toggle('sort-1')
        e.target.setAttribute('sort', '-')
        renderCards(cardsData)
    }
}

document.getElementById('sort').addEventListener('click', (e) => sort(e))

document.getElementById('search').addEventListener('input', (e) => searchForCards(e.target.value))

renderCards(cardsData)


burgerMenu.addEventListener('click', function() {
    this.classList.toggle('active');
    navLinks.classList.toggle('active');
});

const dropdownTrigger = document.querySelector('.dropdown-trigger');
if (dropdownTrigger) {
    dropdownTrigger.addEventListener('click', function(e) {
        if (window.innerWidth <= 900) {
            e.preventDefault();
            dropdown.classList.toggle('active');
        }
    });
}

document.addEventListener('click', function(e) {
    if (window.innerWidth <= 900) {
        if (!e.target.closest('nav') && navLinks.classList.contains('active')) {
            burgerMenu.classList.remove('active');
            navLinks.classList.remove('active');
            dropdown.classList.remove('active');
        }
    }
});
