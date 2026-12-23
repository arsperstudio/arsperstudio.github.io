// Ana sayfa menüsü: üstüne gelinen oyunun görseli sahneye gelir.
const b = [...document.querySelectorAll('.menu li a')], s = [...document.querySelectorAll('.sahne img')];
const ac = (i) => { b.forEach((x, j) => x.classList.toggle('acik', i === j)); s.forEach((x, j) => x.classList.toggle('acik', i === j)); };
b.forEach((x, i) => { x.addEventListener('pointerenter', () => ac(i)); x.addEventListener('focus', () => ac(i)); });
