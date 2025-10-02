const btnElement = document.querySelector('#primaryNav > button');
const navElement = document.querySelector('#primaryNav > ul');


btnElement.addEventListener('click', () => {
    btnElement.classList.toggle('open');
    navElement.classList.toggle('open');
    
});
// current year in footer
const theTime = new Date();
document.querySelector('#year').textContent = theTime.getFullYear();