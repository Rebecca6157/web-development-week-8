// Scroll Animation
const elements = document.querySelectorAll('.animate-on-scroll');


const observer = new IntersectionObserver(entries => {
entries.forEach(entry => {
if(entry.isIntersecting){
entry.target.classList.add('show');
}
});
});


elements.forEach(el => observer.observe(el));


// Form Validation
function validateForm() {
const name = document.getElementById('name').value;
if(name.length < 3){
alert('Name must be at least 3 characters');
return false;
}
return true;
}