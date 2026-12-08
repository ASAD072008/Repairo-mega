import { 
  ServiceCategory, 
  ProfessionalProfile, 
  Booking, 
  Complaint, 
  NotificationItem 
} from '../types';

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'electrical',
    name: 'Electrical',
    iconName: 'Zap',
    description: 'Fan, wiring, inverter, switchboards and motor repairs',
    isPopular: true,
    skills: [
      {
        id: 'fan_repair',
        name: 'Fan Repair & Installation',
        categoryId: 'electrical',
        baseCharge: 99,
        estimatedDuration: '30-45 min',
        commonIssues: ['Noisy ceiling fan', 'Regulator not working', 'Fan speed slow', 'Capacitor failure', 'New fan install']
      },
      {
        id: 'wiring_repair',
        name: 'House Wiring & Short Circuit',
        categoryId: 'electrical',
        baseCharge: 149,
        estimatedDuration: '45-90 min',
        commonIssues: ['Tripping MCB', 'Sparking wires', 'Burnt socket', 'Complete power outage', 'Earthing issue']
      },
      {
        id: 'inverter_service',
        name: 'Inverter & Battery Setup',
        categoryId: 'electrical',
        baseCharge: 199,
        estimatedDuration: '60 min',
        commonIssues: ['Inverter beep sound', 'Battery not charging', 'Backup low', 'Distilled water top-up']
      },
      {
        id: 'motor_repair',
        name: 'Water Pump & Motor Repair',
        categoryId: 'electrical',
        baseCharge: 199,
        estimatedDuration: '60-90 min',
        commonIssues: ['Pump not lifting water', 'Motor humming sound', 'Starter burnt', 'Water pressure low']
      },
      {
        id: 'other_electrical',
        name: 'General Electrical & Switches',
        categoryId: 'electrical',
        baseCharge: 99,
        estimatedDuration: '30 min',
        commonIssues: ['Switchboard replacement', 'Bulb holder burnt', 'Heavy appliance plug setup']
      }
    ]
  },
  {
    id: 'plumbing',
    name: 'Plumbing',
    iconName: 'Wrench',
    description: 'Tap leak, pipe joint, drain clog, toilet and tank plumbing',
    isPopular: true,
    skills: [
      {
        id: 'tap_leakage',
        name: 'Tap & Faucet Leak Repair',
        categoryId: 'plumbing',
        baseCharge: 99,
        estimatedDuration: '20-40 min',
        commonIssues: ['Continuous dripping tap', 'Mixer valve loose', 'Washer damage', 'Low tap flow']
      },
      {
        id: 'pipe_leakage',
        name: 'Concealed & Exposed Pipe Leak',
        categoryId: 'plumbing',
        baseCharge: 149,
        estimatedDuration: '45-75 min',
        commonIssues: ['Burst CPVC pipe', 'Wall seepage from pipe', 'Joint leaking', 'Main line crack']
      },
      {
        id: 'drain_blockage',
        name: 'Drain & Sink Unclogging',
        categoryId: 'plumbing',
        baseCharge: 149,
        estimatedDuration: '30-60 min',
        commonIssues: ['Kitchen sink choking', 'Bathroom floor trap water stagnant', 'Main drain choke']
      },
      {
        id: 'bathroom_plumbing',
        name: 'Bathroom & Sanitary Fittings',
        categoryId: 'plumbing',
        baseCharge: 199,
        estimatedDuration: '60 min',
        commonIssues: ['Commode flush leak', 'Jet spray broken', 'Shower valve repair', 'Wash basin install']
      }
    ]
  },
  {
    id: 'ac_service',
    name: 'AC Service & Repair',
    iconName: 'Wind',
    description: 'Split & window AC cooling, gas leak, jet wash and fan repair',
    isPopular: true,
    skills: [
      {
        id: 'ac_cooling',
        name: 'AC Not Cooling / Low Cooling',
        categoryId: 'ac_service',
        baseCharge: 99,
        estimatedDuration: '45-60 min',
        commonIssues: ['AC running but room warm', 'Capacitor faulty', 'Compressor cutting off', 'Dirty filters']
      },
      {
        id: 'ac_gas_leak',
        name: 'AC Gas Check & Leak Repair',
        categoryId: 'ac_service',
        baseCharge: 249,
        estimatedDuration: '60-90 min',
        commonIssues: ['Copper coil ice formation', 'Gas pressure low', 'Hissing noise', 'Flaring repair']
      },
      {
        id: 'ac_jet_service',
        name: 'Deep Foam Jet Cleaning',
        categoryId: 'ac_service',
        baseCharge: 299,
        estimatedDuration: '45-60 min',
        commonIssues: ['Musty odor', 'Low airflow', 'Blower choked with dust', 'Water dripping inside']
      },
      {
        id: 'ac_install_uninstall',
        name: 'AC Installation / Removal',
        categoryId: 'ac_service',
        baseCharge: 499,
        estimatedDuration: '90-120 min',
        commonIssues: ['New split AC bracket install', 'Outdoor unit wall mount', 'Piping extension']
      }
    ]
  },
  {
    id: 'washing_machine',
    name: 'Washing Machine',
    iconName: 'Disc',
    description: 'Front load, top load, spin drum, drain motor and PCB repair',
    isPopular: true,
    skills: [
      {
        id: 'wm_drum_spin',
        name: 'Drum Not Spinning / High Vibration',
        categoryId: 'washing_machine',
        baseCharge: 149,
        estimatedDuration: '45-60 min',
        commonIssues: ['Belt snapped', 'Motor capacitor dead', 'Drum shockers worn', 'Unbalanced load error']
      },
      {
        id: 'wm_drain_water',
        name: 'Water Drainage & Inlet Issues',
        categoryId: 'washing_machine',
        baseCharge: 149,
        estimatedDuration: '45 min',
        commonIssues: ['Water not draining out (E20/OE error)', 'Inlet valve choked', 'Continuous water filling']
      },
      {
        id: 'wm_pcb_power',
        name: 'PCB Motherboard & Power Issue',
        categoryId: 'washing_machine',
        baseCharge: 199,
        estimatedDuration: '60-90 min',
        commonIssues: ['Machine not turning on', 'Control panel blinking', 'Door lock sensor error']
      }
    ]
  },
  {
    id: 'refrigerator',
    name: 'Refrigerator',
    iconName: 'Snowflake',
    description: 'Double door, single door, cooling coil, thermostat and compressor',
    skills: [
      {
        id: 'fridge_cooling',
        name: 'Freezer Working but Lower Part Warm',
        categoryId: 'refrigerator',
        baseCharge: 149,
        estimatedDuration: '45-60 min',
        commonIssues: ['Defrost timer issue', 'Blower fan stuck', 'Air duct choked with ice']
      },
      {
        id: 'fridge_compressor',
        name: 'Compressor & Relay Replacement',
        categoryId: 'refrigerator',
        baseCharge: 199,
        estimatedDuration: '60-90 min',
        commonIssues: ['Clicking sound from back', 'Refrigerator tripping main power', 'No cooling at all']
      },
      {
        id: 'fridge_gas',
        name: 'Refrigerant Gas Charging',
        categoryId: 'refrigerator',
        baseCharge: 249,
        estimatedDuration: '60 min',
        commonIssues: ['Cooling fading over time', 'Condenser coil leak']
      }
    ]
  },
  {
    id: 'microwave',
    name: 'Microwave Oven',
    iconName: 'Flame',
    description: 'Convection, grill, solo magnetron and touch panel repair',
    skills: [
      {
        id: 'micro_heating',
        name: 'Microwave Not Heating Food',
        categoryId: 'microwave',
        baseCharge: 149,
        estimatedDuration: '30-45 min',
        commonIssues: ['Magnetron diode burnt', 'High voltage capacitor bad', 'Turntable rotates but no heat']
      },
      {
        id: 'micro_sparking',
        name: 'Sparking Inside & Plate Stuck',
        categoryId: 'microwave',
        baseCharge: 149,
        estimatedDuration: '30-45 min',
        commonIssues: ['Mica wave guard burnt', 'Turntable coupler cracked', 'Roller ring worn']
      }
    ]
  },
  {
    id: 'water_purifier',
    name: 'Water Purifier (RO)',
    iconName: 'Droplets',
    description: 'RO membrane, sediment filter, booster pump, taste & UV lamp',
    skills: [
      {
        id: 'ro_filter_change',
        name: 'Complete Filter Cartridge & Membrane',
        categoryId: 'water_purifier',
        baseCharge: 99,
        estimatedDuration: '30-45 min',
        commonIssues: ['TDS reading high', 'Water taste foul', 'Slow water dispense flow']
      },
      {
        id: 'ro_pump_leak',
        name: 'Booster Pump & Leakage Repair',
        categoryId: 'water_purifier',
        baseCharge: 149,
        estimatedDuration: '45 min',
        commonIssues: ['Purifier continuously vibrating', 'Water leaking from connectors', 'SMPS adapter dead']
      }
    ]
  },
  {
    id: 'other_appliances',
    name: 'Other Appliances',
    iconName: 'Cpu',
    description: 'Geyser, kitchen chimney, air cooler and induction cooktop repairs',
    skills: [
      {
        id: 'geyser_repair',
        name: 'Geyser & Water Heater Repair',
        categoryId: 'other_appliances',
        baseCharge: 149,
        estimatedDuration: '45-60 min',
        commonIssues: ['No hot water', 'Water leaking from tank', 'Geyser tripping MCB', 'Thermostat faulty']
      },
      {
        id: 'chimney_service',
        name: 'Kitchen Chimney Service & Baffle Filter',
        categoryId: 'other_appliances',
        baseCharge: 199,
        estimatedDuration: '60 min',
        commonIssues: ['Heavy oil clogging', 'Motor humming loudly', 'Suction power low', 'Touch button unresponsive']
      },
      {
        id: 'air_cooler',
        name: 'Air Cooler Motor & Pump Service',
        categoryId: 'other_appliances',
        baseCharge: 120,
        estimatedDuration: '30-45 min',
        commonIssues: ['Submersible pump not throwing water', 'Fan motor stuck', 'Honeycomb pad replacement']
      },
      {
        id: 'induction_repair',
        name: 'Induction Cooktop Repair',
        categoryId: 'other_appliances',
        baseCharge: 149,
        estimatedDuration: '30-60 min',
        commonIssues: ['IGBT burnt (E0/E1 error)', 'Pan not detected', 'Fan cooling stopped']
      }
    ]
  },
  {
    id: 'cleaning',
    name: 'Cleaning & Sanitation',
    iconName: 'Sparkles',
    description: 'Deep home cleaning, kitchen exhaust, bathroom sanitation and tank cleaning',
    isPopular: true,
    skills: [
      {
        id: 'deep_cleaning',
        name: 'Full Home Deep Cleaning',
        categoryId: 'cleaning',
        baseCharge: 499,
        estimatedDuration: '120-180 min',
        commonIssues: ['Move-in/Move-out deep scrub', 'Balcony & window track vacuuming', 'Floor machine buffing']
      },
      {
        id: 'kitchen_cleaning',
        name: 'Kitchen Exhaust & Tile Degreasing',
        categoryId: 'cleaning',
        baseCharge: 299,
        estimatedDuration: '60-90 min',
        commonIssues: ['Oil and grease removal on tiles', 'Cabinets interior wiping', 'Sink drain sanitation']
      },
      {
        id: 'bathroom_sanitization',
        name: 'Bathroom Anti-Scale & Deep Scrub',
        categoryId: 'cleaning',
        baseCharge: 249,
        estimatedDuration: '45-60 min',
        commonIssues: ['Hard water stain removal', 'Tile grout descaling', 'Commode sanitization and polish']
      }
    ]
  },
  {
    id: 'other_repairs',
    name: 'Other Repairs & Carpentry',
    iconName: 'Hammer',
    description: 'Door locks, hinges, furniture repair and general handyman tasks',
    skills: [
      {
        id: 'door_lock_repair',
        name: 'Door Lock & Latch Repair',
        categoryId: 'other_repairs',
        baseCharge: 149,
        estimatedDuration: '30-45 min',
        commonIssues: ['Main door lock jammed', 'Handle broken', 'New mortise lock fitting']
      },
      {
        id: 'hinge_drawer',
        name: 'Cabinet Hinge & Drawer Channel',
        categoryId: 'other_repairs',
        baseCharge: 120,
        estimatedDuration: '30-60 min',
        commonIssues: ['Wardrobe door sagging', 'Telescopic channel stuck', 'Hydraulic hinge loose']
      }
    ]
  },
  {
    id: 'painting',
    name: 'Painting Service',
    iconName: 'Paintbrush',
    description: 'Interior repainting, wall waterproofing, putty finish, and touch-ups',
    isPopular: true,
    skills: [
      {
        id: 'wall_painting',
        name: 'Room & Wall Repainting',
        categoryId: 'painting',
        baseCharge: 299,
        estimatedDuration: '60-120 min',
        commonIssues: ['Peeling paint', 'Color fading', 'Accent wall touchup', 'Water damp stains']
      },
      {
        id: 'waterproofing',
        name: 'Wall Seepage & Waterproofing',
        categoryId: 'painting',
        baseCharge: 349,
        estimatedDuration: '60-90 min',
        commonIssues: ['Ceiling leakage', 'Efflorescence salt marks', 'Rain seepage coating']
      }
    ]
  },
  {
    id: 'pest_control',
    name: 'Pest Control Service',
    iconName: 'ShieldAlert',
    description: 'Eco-safe termite treatment, cockroach herbal gel, and bedbug extermination',
    isPopular: true,
    skills: [
      {
        id: 'cockroach_control',
        name: 'Kitchen & Home Pest Treatment',
        categoryId: 'pest_control',
        baseCharge: 249,
        estimatedDuration: '45-60 min',
        commonIssues: ['Cockroach infestation in cabinets', 'Ant trails', 'Silverfish in wardrobes']
      },
      {
        id: 'termite_treatment',
        name: 'Wood Termite Drill & Fill',
        categoryId: 'pest_control',
        baseCharge: 499,
        estimatedDuration: '90-120 min',
        commonIssues: ['Wood dust dropping from doorframes', 'Hollow sounding furniture', 'Mud tunnels']
      }
    ]
  },
  {
    id: 'carpenter',
    name: 'Carpenter Service',
    iconName: 'Hammer',
    description: 'Furniture assembly, modular kitchen fitting, hinge fixing, and custom woodwork',
    isPopular: true,
    skills: [
      {
        id: 'furniture_assembly',
        name: 'Furniture Assembly & Repair',
        categoryId: 'carpenter',
        baseCharge: 199,
        estimatedDuration: '45-60 min',
        commonIssues: ['Bed frame loose', 'Wardrobe sliding door jammed', 'Table leg wobbly', 'Hinges misaligned']
      },
      {
        id: 'lock_installation',
        name: 'Lock & Handle Fitting',
        categoryId: 'carpenter',
        baseCharge: 149,
        estimatedDuration: '30-45 min',
        commonIssues: ['Main door deadbolt broken', 'Handle stuck', 'Safety latch loose']
      }
    ]
  },
  {
    id: 'car_wash',
    name: 'Car Wash Service',
    iconName: 'Car',
    description: 'Doorstep high-pressure foam wash, interior deep vacuum, and dashboard polish',
    isPopular: true,
    skills: [
      {
        id: 'doorstep_car_wash',
        name: 'Complete Exterior Foam Wash',
        categoryId: 'car_wash',
        baseCharge: 249,
        estimatedDuration: '45 min',
        commonIssues: ['Mud and grime buildup', 'Water mark stains', 'Tire shine & pressure wash']
      },
      {
        id: 'interior_deep_clean',
        name: 'Interior Vacuum & Upholstery Clean',
        categoryId: 'car_wash',
        baseCharge: 399,
        estimatedDuration: '60 min',
        commonIssues: ['Dusty fabric seats', 'AC vent dust', 'Food crumbs and odor']
      }
    ]
  }
];

// All fake data removed. The platform starts clean and stores genuine records in Firestore in real time.
export const MOCK_PROFESSIONALS: ProfessionalProfile[] = [];
export const INITIAL_BOOKINGS: Booking[] = [];
export const MOCK_COMPLAINTS: Complaint[] = [];
export const MOCK_NOTIFICATIONS: NotificationItem[] = [];

export const SAFETY_HAZARD_DATABASE: Record<string, { type: 'electrical' | 'gas' | 'sparking' | 'general'; title: string; message: string }> = {
  wiring_repair: {
    type: 'electrical',
    title: 'Electrical Shock & Fire Hazard',
    message: 'Do NOT touch bare wires, switchboards, or wet walls near sparking points. Immediately turn off your home Main MCB / Inverter bypass switch and maintain a safe distance.'
  },
  micro_sparking: {
    type: 'sparking',
    title: 'High Voltage Spark Hazard',
    message: 'Unplug the microwave immediately from wall socket. Avoid looking closely through glass while energized. Do not attempt to operate until professional inspects the mica sheet.'
  },
  ac_gas_leak: {
    type: 'gas',
    title: 'Refrigerant & Enclosed Space Alert',
    message: 'Keep bedroom windows and doors well ventilated. Do not ignite matches, lighters, or incense sticks near indoor or outdoor units.'
  },
  motor_repair: {
    type: 'electrical',
    title: 'Water & Electrical Contact Risk',
    message: 'Never step into stagnant water near an active motor or starter switch. Cut the pump main power switch before inspecting.'
  },
  geyser_repair: {
    type: 'electrical',
    title: 'Water Heater & Electric Risk',
    message: 'Switch off geyser MCB switch immediately. Do not touch water pipes connected to the water heater while the unit is sparking or leaking hot water.'
  }
};
