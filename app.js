 let cryptoData = [];

    async function fetchCryptoWithAsync() {
      try {
        const res = await fetch("crypto.json"); 
        const data = await res.json();
        cryptoData = data;
        renderTable(cryptoData);
      } catch (err) {
        console.error("Error fetching with async/await:", err);
      }
    }

    function renderTable(data) {
      const tbody = document.getElementById("tableBody");
      tbody.innerHTML = "";
      data.forEach(coin => {
        tbody.innerHTML += `
          <tr>
            <td><img src="${coin.image}" alt="${coin.name}"></td>
            <td>${coin.name}</td>
            <td>${coin.symbol.toUpperCase()}</td>
            <td>$${coin.current_price}</td>
            <td>${coin.total_volume.toLocaleString()}</td>
            <td>${coin.market_cap.toLocaleString()}</td>
            <td class="${coin.price_change_percentage_24h >= 0 ? 'positive' : 'negative'}">
              ${coin.price_change_percentage_24h.toFixed(2)}%
            </td>
          </tr>
        `;
      });
    }

    function handleSearch() {
      const value = document.getElementById("searchInput").value.toLowerCase();
      const filtered = cryptoData.filter(coin =>
        coin.name.toLowerCase().includes(value) || coin.symbol.toLowerCase().includes(value)
      );
      renderTable(filtered);
    }

    function sortByMarketCap() {
      const sorted = [...cryptoData].sort((a, b) => b.market_cap - a.market_cap);
      renderTable(sorted);
    }

    function sortByChange() {
      const sorted = [...cryptoData].sort((a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h);
      renderTable(sorted);
    }

    fetchCryptoWithAsync();