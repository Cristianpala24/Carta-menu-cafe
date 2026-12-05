'use strict';
const pedido = new Map();
const $ = (id) => document.getElementById(id);
function pintar() {
  let total = 0;
  $('pedido').replaceChildren(...[...pedido].map(([nombre, { precio, n }]) => {
    total += precio * n; // precios en centavos para evitar errores de redondeo
    const li = document.createElement('li');
    const quitar = document.createElement('button'); quitar.type = 'button'; quitar.textContent = '−'; quitar.setAttribute('aria-label', `Quitar ${nombre}`);
    quitar.onclick = () => { const x = pedido.get(nombre); if (--x.n === 0) pedido.delete(nombre); pintar(); };
    const s = document.createElement('span'); s.textContent = `${n} × ${nombre} — ${(precio * n / 100).toFixed(2)}`;
    li.append(s, quitar); return li;
  }));
  $('total').textContent = (total / 100).toFixed(2);
}
document.querySelectorAll('.item').forEach((item) => {
  const nombre = item.querySelector('p').textContent.trim();
  const precio = Math.round(Number(item.querySelector('.price').textContent) * 100);
  const b = document.createElement('button'); b.type = 'button'; b.textContent = '+'; b.setAttribute('aria-label', `Agregar ${nombre}`);
  b.onclick = () => { const x = pedido.get(nombre) || { precio, n: 0 }; x.n++; pedido.set(nombre, x); pintar(); };
  item.append(b);
});
$('vaciar').onclick = () => { pedido.clear(); pintar(); };
$('imprimir').onclick = () => window.print();
