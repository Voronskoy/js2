const content = document.getElementById('content');
console.dir(content)
content.className = 'content'

const btn = document.getElementById('btn');
console.dir(btn)

// btn.onclick = function handle() {
//     alert('you= make click on button');
// };

// btn.onclick = function handle() {
//     content.textContent = 'qwerty!';
// };
if (Math.random() > 0.9){
btn.addEventListener('click', function () {
    console.log('you= make click on button');
});}
btn.addEventListener('click', function () {
    content.textContent = 'qwerty!';
});
btn.addEventListener('click', function () {
    btn.style.width = '200px';
    });