async function buscarClima() {
  var cidade = document.getElementById('cidade').value;
  var mensagem = document.getElementById('mensagem');
  var resultado = document.getElementById('resultado');

  if (cidade === '') {
    mensagem.textContent = 'Digite o nome de uma cidade.';
    return;
  }

  mensagem.textContent = 'Buscando...';
  resultado.style.display = 'none';

  // Passo 1: buscar as coordenadas da cidade
  var geoResposta = await fetch('https://geocoding-api.open-meteo.com/v1/search?name=' + cidade + '&count=1&language=pt');
  var geoData = await geoResposta.json();

  if (!geoData.results) {
    mensagem.textContent = 'Cidade não encontrada.';
    return;
  }

  var lat = geoData.results[0].latitude;
  var lon = geoData.results[0].longitude;
  var nome = geoData.results[0].name;
  var pais = geoData.results[0].country;

  // Passo 2: buscar o clima usando as coordenadas
  var climaResposta = await fetch('https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon + '&current=temperature_2m,relative_humidity_2m,wind_speed_10m');
  var climaData = await climaResposta.json();

  var temp = climaData.current.temperature_2m;
  var umidade = climaData.current.relative_humidity_2m;
  var vento = climaData.current.wind_speed_10m;

  // Passo 3: mostrar os dados na tela
  document.getElementById('nomeCidade').textContent = nome + ', ' + pais;
  document.getElementById('temperatura').textContent = 'Temperatura: ' + temp + '°C';
  document.getElementById('umidade').textContent = 'Umidade: ' + umidade + '%';
  document.getElementById('vento').textContent = 'Vento: ' + vento + ' km/h';

  mensagem.textContent = '';
  resultado.style.display = 'block';
}
