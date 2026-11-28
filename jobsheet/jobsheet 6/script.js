//kotak overview, history, dan character statuses berubah warna saat terkena cursor

const box = document.getElementById('link-box');

box.addEventListener('mouseenter', function() {
    box.style.backgroundColor = '#890395';
    box.style.color = '#ffffff';
});

box.addEventListener('mouseleave', function() {
    box.style.backgroundColor = '#890395' ;
    box.style.color = '#ffffff' ;
});

const box2 = document.getElementById('link-box2');

box2.addEventListener('mouseenter', function() {
    box2.style.backgroundColor = '#890395';
    box2.style.color = '#ffffff';
});

box2.addEventListener('mouseleave', function() {
    box2.style.backgroundColor = '#e820b6' ;
    box2.style.color = '#ffffff' ;
});

const box3 = document.getElementById('link-box3');

box3.addEventListener('mouseenter', function() {
    box3.style.backgroundColor = '#890395';
    box3.style.color = '#ffffff';
});

box3.addEventListener('mouseleave', function() {
    box3.style.backgroundColor = '#e820b6' ;
    box3.style.color = '#ffffff' ;
});

//tombol dark mode

const button = document.getElementById('btn-toggle');
button.onclick = function() {
    document.body.classList.toggle('dark-theme');

    if (document.body.classList.contains ('dark-theme')) {
        button.innerText = "Light Mode"
        button.style.backgroundColor = "#f9eefe";
        button.style.color = "#420a3a";
    } else {
        button.innerText = "Dark Mode";
        button.style.backgroundColor = "#420a3a";
        button.style.color = "#ffabea";
    }
};
