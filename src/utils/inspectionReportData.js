// Deterministic sample inspection report generator for demonstration only.
// Never represents a real third-party or dealership inspection.

function hashString(str) {
  let hash = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

const CATEGORY_TEMPLATES = [
  {
    key: 'engine',
    category: 'Engine Condition',
    Good: {
      description: 'Smooth idle, clean engine oil level, and no abnormal knocking or oil seepage noted.',
      notes: 'Cold start check completed cleanly during sample walkthrough.',
    },
    Average: {
      description: 'Runs steadily with minor age-consistent engine bay dust and routine wear.',
      notes: 'Recommend standard oil and filter service at next interval.',
    },
    'Needs Attention': {
      description: 'Slight vibration detected at idle; valve cover gasket should be inspected closer.',
      notes: 'Suggest thorough mechanic diagnostic prior to purchase.',
    },
    'Not Inspected': {
      description: 'Detailed compression check not included in this sample demonstration summary.',
      notes: 'Pending physical workshop evaluation.',
    },
  },
  {
    key: 'transmission',
    category: 'Transmission',
    Good: {
      description: 'Gear shifts engage smoothly without jerks, grinding, or clutch slippage.',
      notes: 'Low-speed and highway shift response noted as consistent.',
    },
    Average: {
      description: 'Acceptable gear engagement with mild stiffness typical of mileage.',
      notes: 'Transmission fluid inspection advised at next scheduled service.',
    },
    'Needs Attention': {
      description: 'Minor delay noted when shifting under load; mountings may need inspection.',
      notes: 'Verify during an on-road test drive.',
    },
    'Not Inspected': {
      description: 'Internal clutch wear measurement was not recorded for this sample listing.',
      notes: 'Physical road test recommended.',
    },
  },
  {
    key: 'brakes',
    category: 'Brakes',
    Good: {
      description: 'Responsive pedal feel, balanced stopping, and healthy front/rear brake pad depth.',
      notes: 'ABS warning lamp cleared cleanly on ignition check.',
    },
    Average: {
      description: 'Stopping distance is normal; front pads approaching mid-life wear.',
      notes: 'Plan pad replacement within the next 10,000–15,000 km.',
    },
    'Needs Attention': {
      description: 'Slight squeal under firm braking; disc lip wear visible on front axle.',
      notes: 'Brake pad and rotor servicing recommended before long highway drives.',
    },
    'Not Inspected': {
      description: 'Hydraulic brake fluid moisture reading not recorded in sample data.',
      notes: 'Verify brake fluid age at service center.',
    },
  },
  {
    key: 'tyres',
    category: 'Tyres',
    Good: {
      description: 'Even tread wear across all four tyres with adequate remaining groove depth.',
      notes: 'Spare tyre present with standard toolkit.',
    },
    Average: {
      description: 'Usable tread remaining across all corners with light sidewall scuffs.',
      notes: 'Wheel alignment and rotation suggested within 5,000 km.',
    },
    'Needs Attention': {
      description: 'Uneven wear noted on front tyres; tread nearing minimum replacement indicator.',
      notes: 'Budget for a fresh pair of tyres after purchase.',
    },
    'Not Inspected': {
      description: 'Manufacturing date codes for spare tyre were not logged in this demo entry.',
      notes: 'Check tyre DOT date during viewing.',
    },
  },
  {
    key: 'battery',
    category: 'Battery',
    Good: {
      description: 'Strong cranking performance with clean terminals and healthy charging voltage.',
      notes: 'No corrosion observed around positive or negative clamps.',
    },
    Average: {
      description: 'Starts reliably; battery age indicates approaching mid-service lifecycle.',
      notes: 'Re-check resting voltage before monsoon or winter.',
    },
    'Needs Attention': {
      description: 'Slightly sluggish cold start; battery load test recommended.',
      notes: 'Replacement may be needed within 6–12 months.',
    },
    'Not Inspected': {
      description: 'Full conductance load test not included in this sample report.',
      notes: 'Request a battery health slip at handover.',
    },
  },
  {
    key: 'exterior',
    category: 'Exterior Condition',
    Good: {
      description: 'Clean body panels, uniform paint gloss, and properly aligned doors and boot.',
      notes: 'Minor stone chips expected for normal road driving.',
    },
    Average: {
      description: 'Light surface swirl marks and minor bumper scuffs consistent with city use.',
      notes: 'Routine detailing would refresh overall exterior shine.',
    },
    'Needs Attention': {
      description: 'Visible scratch/scuff marks on bumper corner and door edge.',
      notes: 'Cosmetic touch-up recommended; inspect panels in daylight.',
    },
    'Not Inspected': {
      description: 'Paint thickness gauge reading not logged for this sample record.',
      notes: 'Inspect panel gaps in natural lighting.',
    },
  },
  {
    key: 'interior',
    category: 'Interior Condition',
    Good: {
      description: 'Well-kept upholstery, intact headliner, and clean odor-free cabin trim.',
      notes: 'Controls, seat adjustments, and latches function properly.',
    },
    Average: {
      description: 'Normal wear on driver bolster and steering grip; tidy cabin overall.',
      notes: 'Deep interior vacuuming and conditioning optional.',
    },
    'Needs Attention': {
      description: 'Minor wear mark on armrest fabric and light trim scuffs on lower door panel.',
      notes: 'Cosmetic only; functional switches operate normally.',
    },
    'Not Inspected': {
      description: 'Under-carpet moisture check not recorded in this demonstration report.',
      notes: 'Lift floor mats during in-person inspection.',
    },
  },
  {
    key: 'suspension',
    category: 'Suspension',
    Good: {
      description: 'Composed ride over uneven patches with no clunking or fluid leak on struts.',
      notes: 'Straight tracking observed at moderate city speeds.',
    },
    Average: {
      description: 'Comfortable ride with minor firmness from aging rubber bushings.',
      notes: 'Re-check shock absorbers during next periodic service.',
    },
    'Needs Attention': {
      description: 'Light knocking sound over sharp speed breakers; check lower arm bushings.',
      notes: 'Workshop lift inspection advised.',
    },
    'Not Inspected': {
      description: 'Underbody lift inspection was not performed in this sample summary.',
      notes: 'Arrange lift check before finalizing.',
    },
  },
  {
    key: 'electrical',
    category: 'Electrical Systems',
    Good: {
      description: 'Headlamps, indicators, power windows, infotainment, and sensors work properly.',
      notes: 'No persistent dashboard fault indicators recorded.',
    },
    Average: {
      description: 'Core lighting and electronics operate fine; one minor accessory switch feels soft.',
      notes: 'Test all cabin buttons and USB ports during viewing.',
    },
    'Needs Attention': {
      description: 'Parking sensor chime intermittent; check rear sensor wiring connector.',
      notes: 'Electrical scan recommended prior to delivery.',
    },
    'Not Inspected': {
      description: 'OBD-II deep fault code scan not included in this demo summary.',
      notes: 'Request diagnostic scan during physical evaluation.',
    },
  },
  {
    key: 'ac',
    category: 'Air Conditioning',
    Good: {
      description: 'Cools cabin quickly with steady airflow, clean vents, and working heater mode.',
      notes: 'Compressor cycles smoothly without unusual noise.',
    },
    Average: {
      description: 'Adequate cooling on city runs; cabin filter replacement may improve airflow.',
      notes: 'Filter refresh recommended before peak summer.',
    },
    'Needs Attention': {
      description: 'Cooling takes longer than expected at idle; check refrigerant pressure.',
      notes: 'AC vent temperature check advised.',
    },
    'Not Inspected': {
      description: 'AC refrigerant pressure gauge reading not recorded in sample entry.',
      notes: 'Test cooling output during test drive.',
    },
  },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function getSampleInspectionReport(car) {
  if (!car) return null;
  const seed = hashString(`${car.id}-${car.year}-${car.brand}`);
  const age = Math.max(0, 2026 - (car.year || 2021));
  const km = car.kilometers || 0;

  // Higher mileage / older vehicles naturally receive slightly more Average / Needs Attention items
  const items = CATEGORY_TEMPLATES.map((tpl, idx) => {
    const roll = (seed + idx * 97) % 100;
    let status = 'Good';

    if (idx === 9 && roll > 92) {
      status = 'Not Inspected';
    } else if (age >= 8 || km >= 65000) {
      if (roll < 42) status = 'Good';
      else if (roll < 78) status = 'Average';
      else if (roll < 92) status = 'Needs Attention';
      else status = 'Not Inspected';
    } else if (age >= 5 || km >= 35000) {
      if (roll < 62) status = 'Good';
      else if (roll < 86) status = 'Average';
      else if (roll < 94) status = 'Needs Attention';
      else status = 'Not Inspected';
    } else {
      if (roll < 78) status = 'Good';
      else if (roll < 93) status = 'Average';
      else status = 'Not Inspected';
    }

    const detail = tpl[status];
    return {
      key: tpl.key,
      category: tpl.category,
      status,
      description: detail.description,
      notes: detail.notes,
    };
  });

  const counts = {
    Good: items.filter((i) => i.status === 'Good').length,
    Average: items.filter((i) => i.status === 'Average').length,
    'Needs Attention': items.filter((i) => i.status === 'Needs Attention').length,
    'Not Inspected': items.filter((i) => i.status === 'Not Inspected').length,
  };

  const day = String((seed % 24) + 2).padStart(2, '0');
  const month = MONTHS[seed % 11];
  const inspectionDate = `${day} ${month} 2026`;

  let overallSummary = `Sample walkthrough indicates strong overall mechanical and cosmetic condition across ${counts.Good} of 10 categories rated Good.`;
  if (counts['Needs Attention'] >= 2) {
    overallSummary = `Sample overview highlights ${counts['Needs Attention']} areas needing attention alongside ${counts.Good} Good categories. A physical workshop check is strongly advised before purchase.`;
  } else if (counts['Needs Attention'] === 1) {
    overallSummary = `Mostly solid sample profile with ${counts.Good} Good categories and 1 category flagged for follow-up inspection during viewing.`;
  } else if (counts.Average >= 4) {
    overallSummary = `Age-consistent sample condition with ${counts.Good} Good and ${counts.Average} Average checkpoints typical for its mileage.`;
  }

  return {
    carId: car.id,
    carTitle: `${car.year} ${car.brand} ${car.model} ${car.variant}`,
    inspectionDate,
    inspectorName: null, // Only show if supplied in real sample data
    odometerReading: car.kilometers,
    overallSummary,
    counts,
    items,
    photos: car.images || [],
  };
}
