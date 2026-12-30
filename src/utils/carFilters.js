export const BUDGET_RANGES = [
  { id: 'under-3', label: 'Under ₹3 Lakhs', min: 0, max: 300000 },
  { id: '3-5', label: '₹3–5 Lakhs', min: 300000, max: 500000 },
  { id: '5-8', label: '₹5–8 Lakhs', min: 500000, max: 800000 },
  { id: '8-12', label: '₹8–12 Lakhs', min: 800000, max: 1200000 },
  { id: '12-20', label: '₹12–20 Lakhs', min: 1200000, max: 2000000 },
  { id: 'above-20', label: 'Above ₹20 Lakhs', min: 2000000, max: null },
];

export const DEFAULT_FILTERS = {
  search: '',
  brand: '',
  model: '',
  minPrice: '',
  maxPrice: '',
  minYear: '',
  fuelType: '',
  transmission: '',
  bodyType: '',
  maxKm: '',
  owners: '',
  location: '',
  registrationType: '',
};

export function filterCars(cars, filters) {
  const searchLower = (filters.search || '').trim().toLowerCase();

  return cars.filter((car) => {
    if (searchLower) {
      const haystack = `${car.brand} ${car.model} ${car.variant} ${car.fuelType} ${car.bodyType} ${car.location} ${car.year}`.toLowerCase();
      if (!haystack.includes(searchLower)) return false;
    }

    if (filters.brand && car.brand.toLowerCase() !== filters.brand.toLowerCase()) {
      return false;
    }

    if (filters.model && car.model.toLowerCase() !== filters.model.toLowerCase()) {
      return false;
    }

    if (filters.minPrice !== '' && filters.minPrice !== null) {
      const minP = Number(filters.minPrice);
      if (!Number.isNaN(minP) && car.price < minP) return false;
    }

    if (filters.maxPrice !== '' && filters.maxPrice !== null) {
      const maxP = Number(filters.maxPrice);
      if (!Number.isNaN(maxP) && car.price > maxP) return false;
    }

    if (filters.minYear !== '' && filters.minYear !== null) {
      const minY = Number(filters.minYear);
      if (!Number.isNaN(minY) && car.year < minY) return false;
    }

    if (filters.fuelType && car.fuelType.toLowerCase() !== filters.fuelType.toLowerCase()) {
      return false;
    }

    if (filters.transmission && car.transmission.toLowerCase() !== filters.transmission.toLowerCase()) {
      return false;
    }

    if (filters.bodyType && car.bodyType.toLowerCase() !== filters.bodyType.toLowerCase()) {
      return false;
    }

    if (filters.maxKm !== '' && filters.maxKm !== null) {
      const maxK = Number(filters.maxKm);
      if (!Number.isNaN(maxK) && car.kilometers > maxK) return false;
    }

    if (filters.owners !== '' && filters.owners !== null) {
      if (filters.owners === '3+') {
        if (car.ownerCount < 3) return false;
      } else {
        const own = Number(filters.owners);
        if (!Number.isNaN(own) && car.ownerCount !== own) return false;
      }
    }

    if (filters.location && car.location.toLowerCase() !== filters.location.toLowerCase()) {
      return false;
    }

    if (filters.registrationType && car.registrationType.toLowerCase() !== filters.registrationType.toLowerCase()) {
      return false;
    }

    return true;
  });
}

export function sortCars(cars, sortBy) {
  const list = [...cars];
  switch (sortBy) {
    case 'price-asc':
      return list.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return list.sort((a, b) => b.price - a.price);
    case 'year-desc':
      return list.sort((a, b) => b.year - a.year || a.kilometers - b.kilometers);
    case 'year-asc':
      return list.sort((a, b) => a.year - b.year || b.kilometers - a.kilometers);
    case 'km-asc':
      return list.sort((a, b) => a.kilometers - b.kilometers);
    case 'km-desc':
      return list.sort((a, b) => b.kilometers - a.kilometers);
    case 'featured':
    default:
      return list.sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return b.year - a.year;
      });
  }
}

export function getFilterOptions(cars) {
  const unique = (arr) => [...new Set(arr.filter(Boolean))].sort();
  return {
    brands: unique(cars.map((c) => c.brand)),
    fuelTypes: unique(cars.map((c) => c.fuelType)),
    transmissions: unique(cars.map((c) => c.transmission)),
    bodyTypes: unique(cars.map((c) => c.bodyType)),
    locations: unique(cars.map((c) => c.location)),
    years: [...new Set(cars.map((c) => c.year))].sort((a, b) => b - a),
    registrationTypes: unique(cars.map((c) => c.registrationType)),
  };
}

export function getSimilarCars(currentCar, allCars, limit = 4) {
  if (!currentCar) return [];
  return allCars
    .filter((car) => car.id !== currentCar.id)
    .map((car) => {
      let score = 0;
      if (car.bodyType === currentCar.bodyType) score += 3;
      if (car.brand === currentCar.brand) score += 2;
      const priceDiffRatio = Math.abs(car.price - currentCar.price) / Math.max(currentCar.price, 1);
      if (priceDiffRatio <= 0.25) score += 3;
      else if (priceDiffRatio <= 0.5) score += 1;
      if (car.fuelType === currentCar.fuelType) score += 1;
      return { car, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.car);
}
