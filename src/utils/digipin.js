export function getDIGIPIN(lat, lon) {
  const grid = [
    ['F', 'C', '9', '8'],
    ['J', '3', '2', '7'],
    ['K', '4', '5', '6'],
    ['L', 'M', 'P', 'T'],
  ];
  let pin = '';
  let minLat = 2.5, maxLat = 38.5, minLon = 63.5, maxLon = 99.5;
  for (let lvl = 1; lvl <= 10; lvl++) {
    let latDiv = (maxLat - minLat) / 4;
    let lonDiv = (maxLon - minLon) / 4;
    let row = Math.floor((maxLat - lat) / latDiv);
    let col = Math.floor((lon - minLon) / lonDiv);
    pin += grid[row][col];
    minLat = maxLat - latDiv * (row + 1);
    maxLat = maxLat - latDiv * row;
    minLon = minLon + lonDiv * col;
    maxLon = minLon + lonDiv;
  }
  return pin;
}

export function getLatLngByDigipin(digipin) {
  let pin = digipin.replace(/-/g, '');
  if (pin.length !== 10) return [null, null];
  const grid = [
    ['F', 'C', '9', '8'],
    ['J', '3', '2', '7'],
    ['K', '4', '5', '6'],
    ['L', 'M', 'P', 'T'],
  ];
  let minLat = 2.5, maxLat = 38.5, minLon = 63.5, maxLon = 99.5;
  for (let lvl = 0; lvl < 10; lvl++) {
    let found = false, ri, ci;
    let latDiv = (maxLat - minLat) / 4;
    let lonDiv = (maxLon - minLon) / 4;
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (grid[r][c] === pin.charAt(lvl)) {
          ri = r; ci = c; found = true; break;
        }
      }
    }
    if (!found) return [null, null];
    let lat1 = maxLat - latDiv * (ri + 1);
    let lat2 = maxLat - latDiv * ri;
    let lon1 = minLon + lonDiv * ci;
    let lon2 = minLon + lonDiv * (ci + 1);
    minLat = lat1; maxLat = lat2;
    minLon = lon1; maxLon = lon2;
  }
  return [(minLat + maxLat) / 2, (minLon + maxLon) / 2];
}
