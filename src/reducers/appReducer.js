export const initialState = {
  user: {
    name: 'Sarah Johnson',
    employeeId: 'EMP-2024-001',
    department: 'Engineering',
    company: 'TechCorp Inc.',
    joinDate: '2024-01-15',
    role: 'Senior Engineer',
  },
  userRole: 'employee', // 'employee' or 'manager'
  benefits: [
    {
      id: 1,
      name: 'Meal Vouchers',
      type: 'food',
      balance: 245.50,
      monthlyLimit: 300,
      used: 54.50,
      icon: '🍽️',
      color: '#f97316',
      lastUsed: '2024-09-19',
      location: 'Office Cafeteria'
    },
    {
      id: 2,
      name: 'Gym Membership',
      type: 'health',
      balance: 15,
      monthlyLimit: 20,
      used: 5,
      icon: '💪',
      color: '#22c55e',
      lastUsed: '2024-09-18',
      location: 'FitLife Gym'
    },
    {
      id: 3,
      name: 'Transport Pass',
      type: 'transport',
      balance: 120.75,
      monthlyLimit: 150,
      used: 29.25,
      icon: '🚇',
      color: '#3b82f6',
      lastUsed: '2024-09-20',
      location: 'Metro Station'
    },
    {
      id: 4,
      name: 'Learning Credits',
      type: 'education',
      balance: 800,
      monthlyLimit: 1000,
      used: 200,
      icon: '📚',
      color: '#a855f7',
      lastUsed: '2024-09-15',
      location: 'Online Platform'
    }
  ],
  recentActivity: [
    {
      id: 1,
      benefit: 'Meal Vouchers',
      amount: -12.50,
      location: 'Office Cafeteria',
      time: '10:30 AM',
      date: '2024-09-20',
      status: 'success'
    },
    {
      id: 2,
      benefit: 'Transport Pass',
      amount: -5.25,
      location: 'Metro Station',
      time: '9:15 AM',
      date: '2024-09-20',
      status: 'success'
    },
    {
      id: 3,
      benefit: 'Gym Membership',
      amount: -1,
      location: 'FitLife Gym',
      time: '6:30 PM',
      date: '2024-09-19',
      status: 'success'
    }
  ],
  notifications: [
    {
      id: 1,
      title: 'Low Balance Alert',
      message: 'Meal vouchers running low: $45 remaining',
      time: '2 hours ago',
      type: 'warning'
    },
    {
      id: 2,
      title: 'New Benefit Added',
      message: 'Wellness allowance now available',
      time: '1 day ago',
      type: 'info'
    }
  ],
  teamData: [
    {
      id: 1,
      name: 'John Smith',
      department: 'Engineering',
      totalUsage: 450,
      efficiency: 85,
      lastActive: '2024-09-20'
    },
    {
      id: 2,
      name: 'Emily Davis',
      department: 'Design',
      totalUsage: 380,
      efficiency: 92,
      lastActive: '2024-09-19'
    }
  ],
  scannerActive: false,
  scannedData: null,
};

export const appReducer = (state, action) => {
  switch (action.type) {
    case 'SET_USER_ROLE':
      return {
        ...state,
        userRole: action.payload,
      };

    case 'SET_BENEFITS':
      return {
        ...state,
        benefits: action.payload,
      };

    case 'UPDATE_BENEFIT_BALANCE':
      return {
        ...state,
        benefits: state.benefits.map(benefit => 
          benefit.id === action.payload.benefitId
            ? {
                ...benefit,
                balance: benefit.balance - action.payload.amount,
                used: benefit.used + action.payload.amount,
              }
            : benefit
        ),
      };

    case 'ADD_ACTIVITY':
      return {
        ...state,
        recentActivity: [action.payload, ...state.recentActivity],
      };

    case 'SET_ACTIVITY':
      return {
        ...state,
        recentActivity: action.payload,
      };

    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [action.payload, ...state.notifications.slice(0, 9)],
      };

    case 'SET_NOTIFICATIONS':
      return {
        ...state,
        notifications: action.payload,
      };

    case 'CLEAR_NOTIFICATIONS':
      return {
        ...state,
        notifications: [],
      };

    case 'SET_SCANNER_ACTIVE':
      return {
        ...state,
        scannerActive: action.payload,
      };

    case 'SET_SCANNED_DATA':
      return {
        ...state,
        scannedData: action.payload,
      };

    default:
      return state;
  }
};