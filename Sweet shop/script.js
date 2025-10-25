const searchBox = document.getElementById('searchBox');
const floorFilter = document.getElementById('floorFilter');
const shops = document.querySelectorAll('.shop');

function filterShops() {
  const searchText = searchBox.value.toLowerCase();
  const selectedFloor = floorFilter.value;

  shops.forEach(shop => {
    const name = shop.querySelector('h3').textContent.toLowerCase();
    const category = shop.getAttribute('data-category').toLowerCase();
    const floor = shop.getAttribute('data-floor');

    const matchesSearch = name.includes(searchText) || category.includes(searchText);
    const matchesFloor = selectedFloor === 'all' || floor === selectedFloor;

    if (matchesSearch && matchesFloor) {
      shop.style.display = 'block';
    } else {
      shop.style.display = 'none';
    }
  });
}

// Event listeners
searchBox.addEventListener('keyup', filterShops);
floorFilter.addEventListener('change', filterShops);

