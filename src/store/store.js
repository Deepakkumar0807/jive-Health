import { create } from 'zustand';
import { initialUsers } from '../data/mockData';

// LocalStorage helpers
const LOCAL_STORAGE_KEY = 'jiva_health_dashboard_users';
const THEME_STORAGE_KEY = 'jiva_health_dashboard_theme';

const getInitialUsers = () => {
  const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error('Failed to parse stored users', e);
    }
  }
  return initialUsers;
};

const getInitialTheme = () => {
  const stored = localStorage.getItem(THEME_STORAGE_KEY);
  if (stored === 'light' || stored === 'dark') {
    return stored;
  }
  return 'light';
};

export const useStore = create((set) => ({
  users: getInitialUsers(),
  activeTab: 'users',
  selectedUserId: null,
  theme: getInitialTheme(),
  isMobileSidebarOpen: false,
  
  setActiveTab: (tab) => set({ activeTab: tab, isMobileSidebarOpen: false }),
  
  setSelectedUserId: (id) => set({ selectedUserId: id }),
  
  toggleTheme: () => set((state) => {
    const nextTheme = state.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    return { theme: nextTheme };
  }),
  
  toggleMobileSidebar: () => set((state) => ({ isMobileSidebarOpen: !state.isMobileSidebarOpen })),
  setMobileSidebarOpen: (isOpen) => set({ isMobileSidebarOpen: isOpen }),
  
  addUser: (newUserData) => set((state) => {
    const randomId = `JH-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const initials = newUserData.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    
    const newAddress = {
      id: `addr-${Math.random().toString(36).substr(2, 9)}`,
      ...newUserData.address,
      isDefault: true
    };
    
    const newUser = {
      id: randomId,
      name: newUserData.name,
      email: newUserData.email,
      phone: newUserData.phone,
      avatar: initials || 'JH',
      role: newUserData.role,
      status: newUserData.status,
      isPrime: newUserData.isPrime,
      joinedDate: new Date().toISOString().split('T')[0],
      lastActive: 'Just now',
      appointmentsCount: 0,
      dob: newUserData.dob,
      gender: newUserData.gender,
      bloodGroup: newUserData.bloodGroup,
      addresses: [newAddress],
      orders: [],
      payments: [],
      familyMembers: []
    };
    
    const nextUsers = [newUser, ...state.users];
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(nextUsers));
    return { users: nextUsers };
  }),
  
  updateUserStatus: (userId, status) => set((state) => {
    const nextUsers = state.users.map((u) => 
      u.id === userId ? { ...u, status, lastActive: 'Just now' } : u
    );
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(nextUsers));
    return { users: nextUsers };
  }),
  
  toggleUserPrime: (userId) => set((state) => {
    const nextUsers = state.users.map((u) => 
      u.id === userId ? { ...u, isPrime: !u.isPrime } : u
    );
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(nextUsers));
    return { users: nextUsers };
  }),
  
  updatePersonalInfo: (userId, data) => set((state) => {
    const nextUsers = state.users.map((u) => 
      u.id === userId ? { ...u, ...data, lastActive: 'Just now' } : u
    );
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(nextUsers));
    return { users: nextUsers };
  }),
  
  addAddress: (userId, address) => set((state) => {
    const newAddress = {
      id: `addr-${Math.random().toString(36).substr(2, 9)}`,
      ...address,
    };
    
    const nextUsers = state.users.map((u) => {
      if (u.id !== userId) return u;
      
      let updatedAddresses = [...u.addresses];
      if (address.isDefault) {
        updatedAddresses = updatedAddresses.map(a => ({ ...a, isDefault: false }));
      }
      if (updatedAddresses.length === 0) {
        newAddress.isDefault = true;
      }
      updatedAddresses.push(newAddress);
      
      return { ...u, addresses: updatedAddresses, lastActive: 'Just now' };
    });
    
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(nextUsers));
    return { users: nextUsers };
  }),
  
  editAddress: (userId, addressId, addressDetails) => set((state) => {
    const nextUsers = state.users.map((u) => {
      if (u.id !== userId) return u;
      
      let updatedAddresses = u.addresses.map((a) => {
        if (a.id === addressId) {
          return { ...a, ...addressDetails };
        }
        if (addressDetails.isDefault) {
          return { ...a, isDefault: false };
        }
        return a;
      });
      
      if (addressDetails.isDefault) {
        updatedAddresses = updatedAddresses.map(a => a.id === addressId ? { ...a, isDefault: true } : a);
      }
      
      return { ...u, addresses: updatedAddresses, lastActive: 'Just now' };
    });
    
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(nextUsers));
    return { users: nextUsers };
  }),
  
  deleteAddress: (userId, addressId) => set((state) => {
    const nextUsers = state.users.map((u) => {
      if (u.id !== userId) return u;
      
      const updatedAddresses = u.addresses.filter(a => a.id !== addressId);
      
      if (updatedAddresses.length > 0 && !updatedAddresses.some(a => a.isDefault)) {
        updatedAddresses[0].isDefault = true;
      }
      
      return { ...u, addresses: updatedAddresses, lastActive: 'Just now' };
    });
    
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(nextUsers));
    return { users: nextUsers };
  }),
  
  addFamilyMember: (userId, member) => set((state) => {
    const newMember = {
      id: `fam-${Math.random().toString(36).substr(2, 9)}`,
      ...member
    };
    
    const nextUsers = state.users.map((u) => {
      if (u.id !== userId) return u;
      return {
        ...u,
        familyMembers: [...u.familyMembers, newMember],
        lastActive: 'Just now'
      };
    });
    
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(nextUsers));
    return { users: nextUsers };
  }),
  
  editFamilyMember: (userId, memberId, memberDetails) => set((state) => {
    const nextUsers = state.users.map((u) => {
      if (u.id !== userId) return u;
      return {
        ...u,
        familyMembers: u.familyMembers.map(m => m.id === memberId ? { ...m, ...memberDetails } : m),
        lastActive: 'Just now'
      };
    });
    
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(nextUsers));
    return { users: nextUsers };
  }),
  
  deleteFamilyMember: (userId, memberId) => set((state) => {
    const nextUsers = state.users.map((u) => {
      if (u.id !== userId) return u;
      return {
        ...u,
        familyMembers: u.familyMembers.filter(m => m.id !== memberId),
        lastActive: 'Just now'
      };
    });
    
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(nextUsers));
    return { users: nextUsers };
  })
}));
