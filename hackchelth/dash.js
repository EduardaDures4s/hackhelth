const ctx = document.getElementById('meuGraficoPizza').getContext('2d');
const meuGraficoPizza = new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['Doadoras', 'Colaboradores'],
    datasets: [{
      data: [400, 250],
      backgroundColor: ['#007bff', ' #E91E63', ]
    }]
  }
});