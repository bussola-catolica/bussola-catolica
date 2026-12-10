var listaLeituras = [];

async function carregarLiturgia() {
  try {
    var urlApi = 'https://' + 'liturgia.up.railway.app/v2/';
    var resposta = await fetch(urlApi);
    var dados = await resposta.json();

    document.getElementById('liturgia-data').innerText = dados.data || 'Hoje';
    document.getElementById('liturgia-titulo').innerText = dados.liturgia || 'Liturgia Diária';
    document.getElementById('liturgia-cor').innerText = dados.cor ? 'Cor litúrgica: ' + dados.cor : '';

    var leituras = dados.leituras || dados;
    listaLeituras = [];

    if (Array.isArray(leituras.primeiraLeitura) && leituras.primeiraLeitura.length > 0) {
      var p1 = leituras.primeiraLeitura.at(0);
      listaLeituras.push({ aba: '1ª Leitura', titulo: p1.titulo, referencia: p1.referencia, texto: p1.texto });
    } else if (leituras.primeiraLeitura && leituras.primeiraLeitura.texto) {
      var p1Obj = leituras.primeiraLeitura;
      listaLeituras.push({ aba: '1ª Leitura', titulo: p1Obj.titulo, referencia: p1Obj.referencia, texto: p1Obj.texto });
    }

    if (Array.isArray(leituras.salmo) && leituras.salmo.length > 0) {
      var s1 = leituras.salmo.at(0);
      listaLeituras.push({ aba: 'Salmo', tipo: 'salmo', referencia: s1.referencia, refrao: s1.refrao, texto: s1.texto });
    } else if (leituras.salmo && leituras.salmo.texto) {
      var s1Obj = leituras.salmo;
      listaLeituras.push({ aba: 'Salmo', tipo: 'salmo', referencia: s1Obj.referencia, refrao: s1Obj.refrao, texto: s1Obj.texto });
    }

    if (Array.isArray(leituras.segundaLeitura) && leituras.segundaLeitura.length > 0) {
      var p2 = leituras.segundaLeitura.at(0);
      listaLeituras.push({ aba: '2ª Leitura', titulo: p2.titulo, referencia: p2.referencia, texto: p2.texto });
    } else if (leituras.segundaLeitura && leituras.segundaLeitura.texto) {
      var p2Obj = leituras.segundaLeitura;
      listaLeituras.push({ aba: '2ª Leitura', titulo: p2Obj.titulo, referencia: p2Obj.referencia, texto: p2Obj.texto });
    }

    if (Array.isArray(leituras.evangelho) && leituras.evangelho.length > 0) {
      var ev = leituras.evangelho.at(0);
      listaLeituras.push({ aba: 'Evangelho', titulo: ev.titulo, referencia: ev.referencia, texto: ev.texto });
    } else if (leituras.evangelho && leituras.evangelho.texto) {
      var evObj = leituras.evangelho;
      listaLeituras.push({ aba: 'Evangelho', titulo: evObj.titulo, referencia: evObj.referencia, texto: evObj.texto });
    }

    var tabsContainer = document.getElementById('liturgia-tabs');
    tabsContainer.innerHTML = '';

    listaLeituras.forEach(function(item, index) {
      var btn = document.createElement('button');
      btn.className = 'tab-btn';
      btn.innerText = item.aba;
      btn.onclick = function() {
        exibirLeitura(index);
      };
      tabsContainer.appendChild(btn);
    });

    var indiceEvangelho = listaLeituras.findIndex(function(item) {
      return item.aba === 'Evangelho';
    });
    exibirLeitura(indiceEvangelho !== -1 ? indiceEvangelho : 0);

  } catch (erro) {
    document.getElementById('liturgia-data').innerText = 'Liturgia Diária';
    document.getElementById('liturgia-texto').innerHTML =
      '<p>Não foi possível carregar as leituras neste momento. Verifique sua conexão e atualize a página.</p>';
  }
}

function exibirLeitura(indice) {
  var item = listaLeituras.at(indice);
  if (!item) return;

  var botoes = document.querySelectorAll('.tab-btn');
  botoes.forEach(function(b, i) {
    b.classList.toggle('active', i === indice);
  });

  var container = document.getElementById('liturgia-texto');
  if (item.tipo === 'salmo') {
    container.innerHTML =
      '<h3>Salmo Responsorial</h3>' +
      '<span class="liturgia-referencia">' + (item.referencia || '') + (item.refrao ? ' — Refrão: ' + item.refrao : '') + '</span>' +
      '<p>' + (item.texto || '') + '</p>';
  } else {
    container.innerHTML =
      '<h3>' + (item.titulo || item.aba) + '</h3>' +
      '<span class="liturgia-referencia">' + (item.referencia || '') + '</span>' +
      '<p>' + (item.texto || '') + '</p>';
  }
}

carregarLiturgia();
