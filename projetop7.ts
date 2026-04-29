const API = '/produtos';

async function carregar() {
  const res = await fetch(API);
  const dados = await res.json();

  const lista = document.getElementById('lista');
  lista.innerHTML = '';

  dados.forEach(p => {
    const li = document.createElement('li');
    li.innerHTML = `
      ${p.nome} - R$${p.preco}
      <button onclick="remover(${p.id})">X</button>
    `;
    lista.appendChild(li);
  });
}

document.getElementById('form').addEventListener('submit', async (e) => {
  e.preventDefault();

  const nome = document.getElementById('nome').value;
  const preco = document.getElementById('preco').value;

  await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nome, preco })
  });

  carregar();
});

async function remover(id) {
  await fetch(`${API}/${id}`, { method: 'DELETE' });
  carregar();
}

carregar();