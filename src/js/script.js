const modeButton = document.getElementById('modeButton')
const currentTheme = localStorage.getItem('theme')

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