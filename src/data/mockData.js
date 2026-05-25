// Helper for addresses
const defaultAddressRahul = {
  id: 'addr-1',
  type: 'Home',
  addressLine: 'Flat 402, Block B, Silver Oak Apartments, HSR Layout',
  city: 'Bengaluru',
  state: 'Karnataka',
  postalCode: '560102',
  country: 'India',
  isDefault: true,
};

const defaultAddressPriya = {
  id: 'addr-2',
  type: 'Work',
  addressLine: 'Care Clinic, Ground Floor, Sector 4, Salt Lake',
  city: 'Kolkata',
  state: 'West Bengal',
  postalCode: '700091',
  country: 'India',
  isDefault: true,
};

const defaultAddressAmit = {
  id: 'addr-3',
  type: 'Home',
  addressLine: 'House No. 12, Gali No. 3, Rajouri Garden',
  city: 'New Delhi',
  state: 'Delhi',
  postalCode: '110027',
  country: 'India',
  isDefault: true,
};

const defaultAddressAnjali = {
  id: 'addr-4',
  type: 'Work',
  addressLine: 'Jiva Health Center, Phase 2, Jubilee Hills',
  city: 'Hyderabad',
  state: 'Telangana',
  postalCode: '500033',
  country: 'India',
  isDefault: true,
};

const defaultAddressVikram = {
  id: 'addr-5',
  type: 'Home',
  addressLine: 'Row House 5, Sunrise Orchards, Koregaon Park',
  city: 'Pune',
  state: 'Maharashtra',
  postalCode: '411001',
  country: 'India',
  isDefault: true,
};

const defaultAddressNeha = {
  id: 'addr-6',
  type: 'Home',
  addressLine: 'Villa 14, Lotus Boulevard, Sector 150',
  city: 'Noida',
  state: 'Uttar Pradesh',
  postalCode: '201310',
  country: 'India',
  isDefault: true,
};

const defaultAddressRohan = {
  id: 'addr-7',
  type: 'Home',
  addressLine: 'Block 2C, Hill View Society, Adyar',
  city: 'Chennai',
  state: 'Tamil Nadu',
  postalCode: '600020',
  country: 'India',
  isDefault: true,
};

export const initialUsers = [
  {
    id: 'JH-2026-1021',
    name: 'Rahul Sharma',
    email: 'rahul.sharma@email.com',
    phone: '+91 98765 43210',
    avatar: 'RS',
    role: 'Patient',
    status: 'Active',
    isPrime: true,
    joinedDate: '2024-03-12',
    lastActive: '10 mins ago',
    appointmentsCount: 8,
    dob: '1990-08-15',
    gender: 'Male',
    bloodGroup: 'O+',
    addresses: [
      defaultAddressRahul,
      {
        id: 'addr-1-work',
        type: 'Work',
        addressLine: 'Building 14, Tech Park, Outer Ring Road',
        city: 'Bengaluru',
        state: 'Karnataka',
        postalCode: '560103',
        country: 'India',
        isDefault: false,
      }
    ],
    orders: [
      {
        id: 'ORD-8712',
        date: '2026-05-18',
        items: [
          { id: 'item-1', name: 'Paracetamol 500mg', quantity: 3, price: 40 },
          { id: 'item-2', name: 'Vitamin D3 60k UI', quantity: 2, price: 120 },
        ],
        totalAmount: 360,
        status: 'Delivered',
        shippingAddress: defaultAddressRahul,
        paymentMethod: 'UPI',
        paymentId: 'TXN-90812'
      },
      {
        id: 'ORD-8642',
        date: '2026-05-02',
        items: [
          { id: 'item-3', name: 'Metformin 500mg', quantity: 4, price: 85 },
          { id: 'item-4', name: 'Atorvastatin 10mg', quantity: 2, price: 110 },
          { id: 'item-5', name: 'Multivitamins Daily', quantity: 1, price: 299 },
        ],
        totalAmount: 859,
        status: 'Delivered',
        shippingAddress: defaultAddressRahul,
        paymentMethod: 'Card',
        paymentId: 'TXN-90514'
      },
      {
        id: 'ORD-8902',
        date: '2026-05-24',
        items: [
          { id: 'item-6', name: 'Amoxicillin 500mg', quantity: 2, price: 150 },
        ],
        totalAmount: 300,
        status: 'Pending',
        shippingAddress: defaultAddressRahul,
        paymentMethod: 'UPI',
        paymentId: 'TXN-91142'
      }
    ],
    payments: [
      {
        id: 'TXN-90812',
        orderId: 'ORD-8712',
        date: '2026-05-18',
        amount: 360,
        method: 'UPI',
        status: 'Success'
      },
      {
        id: 'TXN-90514',
        orderId: 'ORD-8642',
        date: '2026-05-02',
        amount: 859,
        method: 'Card',
        status: 'Success'
      },
      {
        id: 'TXN-91142',
        orderId: 'ORD-8902',
        date: '2026-05-24',
        amount: 300,
        method: 'UPI',
        status: 'Pending'
      }
    ],
    familyMembers: [
      {
        id: 'fam-1',
        name: 'Suman Sharma',
        relationship: 'Spouse',
        dob: '1992-11-20',
        phone: '+91 98765 43211'
      },
      {
        id: 'fam-2',
        name: 'Aarav Sharma',
        relationship: 'Child',
        dob: '2018-05-10',
        phone: 'N/A'
      },
      {
        id: 'fam-3',
        name: 'Devendra Sharma',
        relationship: 'Parent',
        dob: '1962-04-05',
        phone: '+91 94432 10987'
      }
    ]
  },
  {
    id: 'JH-2026-1045',
    name: 'Priya Patel',
    email: 'priya.patel@jivahealth.com',
    phone: '+91 87654 32109',
    avatar: 'PP',
    role: 'Nurse',
    status: 'Active',
    isPrime: false,
    joinedDate: '2024-08-20',
    lastActive: 'Just now',
    appointmentsCount: 24,
    dob: '1995-04-22',
    gender: 'Female',
    bloodGroup: 'B+',
    addresses: [defaultAddressPriya],
    orders: [
      {
        id: 'ORD-5412',
        date: '2026-04-15',
        items: [
          { id: 'item-7', name: 'Digital Thermometer', quantity: 2, price: 450 },
          { id: 'item-8', name: 'Hand Sanitizer 500ml', quantity: 5, price: 150 },
        ],
        totalAmount: 1650,
        status: 'Delivered',
        shippingAddress: defaultAddressPriya,
        paymentMethod: 'UPI',
        paymentId: 'TXN-87421'
      },
      {
        id: 'ORD-5901',
        date: '2026-05-20',
        items: [
          { id: 'item-9', name: 'N95 Face Masks (Pack of 10)', quantity: 2, price: 350 },
        ],
        totalAmount: 700,
        status: 'Delivered',
        shippingAddress: defaultAddressPriya,
        paymentMethod: 'Cash',
        paymentId: 'TXN-89945'
      }
    ],
    payments: [
      {
        id: 'TXN-87421',
        orderId: 'ORD-5412',
        date: '2026-04-15',
        amount: 1650,
        method: 'UPI',
        status: 'Success'
      },
      {
        id: 'TXN-89945',
        orderId: 'ORD-5901',
        date: '2026-05-20',
        amount: 700,
        method: 'Cash',
        status: 'Success'
      }
    ],
    familyMembers: [
      {
        id: 'fam-4',
        name: 'Ketan Patel',
        relationship: 'Sibling',
        dob: '1998-09-12',
        phone: '+91 87654 32101'
      }
    ]
  },
  {
    id: 'JH-2026-2189',
    name: 'Amit Verma',
    email: 'amit.verma@email.com',
    phone: '+91 76543 21098',
    avatar: 'AV',
    role: 'Patient',
    status: 'Inactive',
    isPrime: false,
    joinedDate: '2025-01-10',
    lastActive: '5 days ago',
    appointmentsCount: 1,
    dob: '1988-12-01',
    gender: 'Male',
    bloodGroup: 'A-',
    addresses: [defaultAddressAmit],
    orders: [
      {
        id: 'ORD-2101',
        date: '2025-02-14',
        items: [
          { id: 'item-10', name: 'Cough Syrup (Ivy Leaf)', quantity: 1, price: 180 },
        ],
        totalAmount: 180,
        status: 'Cancelled',
        shippingAddress: defaultAddressAmit,
        paymentMethod: 'Card',
        paymentId: 'TXN-23412'
      }
    ],
    payments: [
      {
        id: 'TXN-23412',
        orderId: 'ORD-2101',
        date: '2025-02-14',
        amount: 180,
        method: 'Card',
        status: 'Failed'
      }
    ],
    familyMembers: []
  },
  {
    id: 'JH-2026-3022',
    name: 'Dr. Anjali Nair',
    email: 'anjali.nair@jivahealth.com',
    phone: '+91 65432 10987',
    avatar: 'AN',
    role: 'Nurse',
    status: 'Active',
    isPrime: true,
    joinedDate: '2023-11-05',
    lastActive: '3 hours ago',
    appointmentsCount: 42,
    dob: '1984-06-30',
    gender: 'Female',
    bloodGroup: 'AB+',
    addresses: [defaultAddressAnjali],
    orders: [
      {
        id: 'ORD-9801',
        date: '2026-05-10',
        items: [
          { id: 'item-11', name: 'Sphygmomanometer (BP Monitor)', quantity: 1, price: 1850 },
          { id: 'item-12', name: 'Stethoscope Classic', quantity: 1, price: 2900 },
        ],
        totalAmount: 4750,
        status: 'Delivered',
        shippingAddress: defaultAddressAnjali,
        paymentMethod: 'Card',
        paymentId: 'TXN-99104'
      },
      {
        id: 'ORD-9905',
        date: '2026-05-25',
        items: [
          { id: 'item-13', name: 'Premium Surgical Gloves (Box)', quantity: 3, price: 400 },
        ],
        totalAmount: 1200,
        status: 'Pending',
        shippingAddress: defaultAddressAnjali,
        paymentMethod: 'UPI',
        paymentId: 'TXN-99881'
      }
    ],
    payments: [
      {
        id: 'TXN-99104',
        orderId: 'ORD-9801',
        date: '2026-05-10',
        amount: 4750,
        method: 'Card',
        status: 'Success'
      },
      {
        id: 'TXN-99881',
        orderId: 'ORD-9905',
        date: '2026-05-25',
        amount: 1200,
        method: 'UPI',
        status: 'Pending'
      }
    ],
    familyMembers: [
      {
        id: 'fam-5',
        name: 'Gopinathan Nair',
        relationship: 'Parent',
        dob: '1955-02-14',
        phone: '+91 65432 10980'
      },
      {
        id: 'fam-6',
        name: 'Savitri Nair',
        relationship: 'Parent',
        dob: '1960-09-08',
        phone: 'N/A'
      }
    ]
  },
  {
    id: 'JH-2026-4402',
    name: 'Vikram Singh',
    email: 'vikram.singh@email.com',
    phone: '+91 99887 76655',
    avatar: 'VS',
    role: 'Patient',
    status: 'Active',
    isPrime: false,
    joinedDate: '2025-05-01',
    lastActive: '1 day ago',
    appointmentsCount: 0,
    dob: '1979-02-28',
    gender: 'Male',
    bloodGroup: 'B-',
    addresses: [defaultAddressVikram],
    orders: [],
    payments: [],
    familyMembers: [
      {
        id: 'fam-7',
        name: 'Rajender Singh',
        relationship: 'Parent',
        dob: '1950-10-15',
        phone: '+91 99887 76650'
      },
      {
        id: 'fam-8',
        name: 'Meena Singh',
        relationship: 'Spouse',
        dob: '1982-07-04',
        phone: '+91 99887 76651'
      },
      {
        id: 'fam-9',
        name: 'Karan Singh',
        relationship: 'Child',
        dob: '2010-12-25',
        phone: 'N/A'
      },
      {
        id: 'fam-10',
        name: 'Simran Singh',
        relationship: 'Child',
        dob: '2014-03-18',
        phone: 'N/A'
      }
    ]
  },
  {
    id: 'JH-2026-5120',
    name: 'Neha Gupta',
    email: 'neha.gupta@email.com',
    phone: '+91 88776 65544',
    avatar: 'NG',
    role: 'Patient',
    status: 'Active',
    isPrime: true,
    joinedDate: '2024-10-18',
    lastActive: '4 hours ago',
    appointmentsCount: 15,
    dob: '1993-07-07',
    gender: 'Female',
    bloodGroup: 'O-',
    addresses: [
      defaultAddressNeha,
      {
        id: 'addr-6-work',
        type: 'Work',
        addressLine: 'Tower C, Infotech Center, Sector 62',
        city: 'Noida',
        state: 'Uttar Pradesh',
        postalCode: '201301',
        country: 'India',
        isDefault: false,
      }
    ],
    orders: [
      {
        id: 'ORD-4001',
        date: '2026-04-30',
        items: [
          { id: 'item-14', name: 'Thyroxine 50mcg', quantity: 6, price: 120 },
          { id: 'item-15', name: 'Calcium + Vit D3', quantity: 2, price: 180 },
        ],
        totalAmount: 1080,
        status: 'Delivered',
        shippingAddress: defaultAddressNeha,
        paymentMethod: 'Card',
        paymentId: 'TXN-41122'
      },
      {
        id: 'ORD-4190',
        date: '2026-05-22',
        items: [
          { id: 'item-16', name: 'Thyroxine 50mcg', quantity: 3, price: 120 },
        ],
        totalAmount: 360,
        status: 'Delivered',
        shippingAddress: defaultAddressNeha,
        paymentMethod: 'UPI',
        paymentId: 'TXN-42201'
      }
    ],
    payments: [
      {
        id: 'TXN-41122',
        orderId: 'ORD-4001',
        date: '2026-04-30',
        amount: 1080,
        method: 'Card',
        status: 'Success'
      },
      {
        id: 'TXN-42201',
        orderId: 'ORD-4190',
        date: '2026-05-22',
        amount: 360,
        method: 'UPI',
        status: 'Success'
      }
    ],
    familyMembers: [
      {
        id: 'fam-11',
        name: 'Ravi Gupta',
        relationship: 'Spouse',
        dob: '1990-03-24',
        phone: '+91 88776 65540'
      }
    ]
  },
  {
    id: 'JH-2026-9042',
    name: 'Rohan Das',
    email: 'rohan.das@email.com',
    phone: '+91 77665 54433',
    avatar: 'RD',
    role: 'Patient',
    status: 'Inactive',
    isPrime: false,
    joinedDate: '2025-02-15',
    lastActive: '3 weeks ago',
    appointmentsCount: 2,
    dob: '1987-10-10',
    gender: 'Male',
    bloodGroup: 'A+',
    addresses: [defaultAddressRohan],
    orders: [
      {
        id: 'ORD-1221',
        date: '2025-03-01',
        items: [
          { id: 'item-17', name: 'Allergy Meds (Cetirizine)', quantity: 2, price: 45 },
          { id: 'item-18', name: 'Nasal Spray Fluticasone', quantity: 1, price: 250 },
        ],
        totalAmount: 340,
        status: 'Delivered',
        shippingAddress: defaultAddressRohan,
        paymentMethod: 'Cash',
        paymentId: 'TXN-12908'
      }
    ],
    payments: [
      {
        id: 'TXN-12908',
        orderId: 'ORD-1221',
        date: '2025-03-01',
        amount: 340,
        method: 'Cash',
        status: 'Success'
      }
    ],
    familyMembers: [
      {
        id: 'fam-12',
        name: 'Bina Das',
        relationship: 'Spouse',
        dob: '1989-05-18',
        phone: '+91 77665 54430'
      },
      {
        id: 'fam-13',
        name: 'Sneha Das',
        relationship: 'Child',
        dob: '2021-02-12',
        phone: 'N/A'
      }
    ]
  }
];
