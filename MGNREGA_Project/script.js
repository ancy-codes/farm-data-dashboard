async function loadData() {
  const district = document.getElementById("district").value.trim();
  const output = document.getElementById("output");
  const lang = document.getElementById("language").value;

  const labelsText = {
    en: { district: "District", price: "Price", trend: "Trend" },
    ta: { district: "மாவட்டம்", price: "விலை", trend: "பாதுகாப்பு" },
    hi: { district: "जिला", price: "कीमत", trend: "रुझान" }
  };

  if (!district) {
    output.innerHTML = "Please enter a district name.";
    return;
  }

  output.innerHTML = "Loading data...";

  try {
    const response = await fetch(
      `https://api.data.gov.in/resource/ee03643a-ee4c-48c2-ac30-9f2f2fab722?api-key=579b464db66ec23bdd0000015ae3e7233af749a64c144a956a2ec212&format=json&limit=10`
    );

    const data = await response.json();
    console.log(data);

    if (data.records && data.records.length > 0) {
      const filtered = data.records.filter(
        record => record.district_name.toLowerCase() === district.toLowerCase()
      );

      if (filtered.length > 0) {
        const record = filtered[0];

        // Show data with icons
        output.innerHTML = `
          <p class="output-item"><span class="output-icon">👩‍🌾</span>${labelsText[lang].district}: <span class="output-value">${record.district_name}</span></p>
          <p class="output-item"><span class="output-icon">💰</span>${labelsText[lang].price}: <span class="output-value">${record.price || 'N/A'}</span></p>
          <p class="output-item"><span class="output-icon">📈</span>${labelsText[lang].trend}: <span class="output-value">${record.trend || 'N/A'}</span></p>
        `;

        // Chart
        const ctx = document.getElementById('myChart').getContext('2d');

        if (window.myChartInstance) window.myChartInstance.destroy();

        // Placeholder months and data
        const months = ['Jan', 'Feb', 'Mar'];
        const prices = [record.price || 0, record.price || 0, record.price || 0];

        window.myChartInstance = new Chart(ctx, {
          type: 'bar',
          data: {
            labels: months,
            datasets: [{
              label: labelsText[lang].price,
              data: prices,
              backgroundColor: 'rgba(75, 192, 192, 0.2)',
              borderColor: 'rgba(75, 192, 192, 1)',
              borderWidth: 1
            }]
          },
          options: {
            scales: { y: { beginAtZero: true } }
          }
        });

      } else {
        output.innerHTML = "No records found for this district.";
      }
    } else {
      output.innerHTML = "No records found.";
    }

  } catch (error) {
    console.error(error);
    output.innerHTML = "Failed to load data. Try again later.";
  }
}
