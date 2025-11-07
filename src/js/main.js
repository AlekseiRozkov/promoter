const menuButton = document.querySelector('.header__burger');
const menu = document.querySelector('.header__nav'); 
const pattern = document.querySelector('.header__pattern'); 


menuButton.addEventListener('click', () => {
	menuButton.classList.toggle('active');
	menu.classList.toggle('header__nav--active');
	pattern.classList.toggle('header__pattern--active');
	// block scroll
	document.body.classList.toggle('no-scroll');
});


