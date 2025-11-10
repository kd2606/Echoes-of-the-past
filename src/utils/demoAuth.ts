// Demo Authentication for Testing and Simulation
// This allows users to test the platform without Supabase setup

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  password: string; // In demo mode only - never store passwords in production!
  isVerified: boolean;
  createdAt: string;
}

const DEMO_USERS_KEY = 'echoes_demo_users';
const DEMO_SESSION_KEY = 'echoes_demo_session';

// Pre-configured demo accounts
const DEFAULT_DEMO_USERS: DemoUser[] = [
  {
    id: 'demo-1',
    name: 'Demo User',
    email: 'demo@echoes.com',
    password: 'demo1234',
    isVerified: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'demo-2',
    name: 'Priya Sharma',
    email: 'priya@example.com',
    password: 'password123',
    isVerified: true,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'demo-3',
    name: 'Rajesh Kumar',
    email: 'rajesh@example.com',
    password: 'test1234',
    isVerified: false,
    createdAt: new Date().toISOString(),
  },
];

export class DemoAuthService {
  private static instance: DemoAuthService;

  private constructor() {
    this.initializeDemoUsers();
  }

  static getInstance(): DemoAuthService {
    if (!DemoAuthService.instance) {
      DemoAuthService.instance = new DemoAuthService();
    }
    return DemoAuthService.instance;
  }

  private initializeDemoUsers() {
    const existingUsers = localStorage.getItem(DEMO_USERS_KEY);
    if (!existingUsers) {
      localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(DEFAULT_DEMO_USERS));
    }
  }

  private getUsers(): DemoUser[] {
    const users = localStorage.getItem(DEMO_USERS_KEY);
    return users ? JSON.parse(users) : DEFAULT_DEMO_USERS;
  }

  private saveUsers(users: DemoUser[]) {
    localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(users));
  }

  private setSession(user: DemoUser) {
    const session = {
      id: user.id,
      email: user.email,
      name: user.name,
      isVerified: user.isVerified,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(session));
  }

  getSession() {
    const session = localStorage.getItem(DEMO_SESSION_KEY);
    return session ? JSON.parse(session) : null;
  }

  clearSession() {
    localStorage.removeItem(DEMO_SESSION_KEY);
  }

  async login(email: string, password: string): Promise<DemoUser | null> {
    const users = this.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      this.setSession(user);
      return user;
    }
    
    return null;
  }

  async signup(name: string, email: string, password: string): Promise<DemoUser | null> {
    const users = this.getUsers();
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
      throw new Error('User with this email already exists');
    }

    const newUser: DemoUser = {
      id: `demo-${Date.now()}`,
      name,
      email,
      password,
      isVerified: false, // Simulate email verification requirement
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    this.saveUsers(users);
    this.setSession(newUser);
    
    return newUser;
  }

  async logout() {
    this.clearSession();
  }

  async verifyEmail(userId: string) {
    const users = this.getUsers();
    const userIndex = users.findIndex(u => u.id === userId);
    
    if (userIndex !== -1) {
      users[userIndex].isVerified = true;
      this.saveUsers(users);
      this.setSession(users[userIndex]);
    }
  }

  // Get all demo accounts (for testing purposes)
  getDemoAccounts(): Array<{ email: string; password: string }> {
    return DEFAULT_DEMO_USERS.map(u => ({
      email: u.email,
      password: u.password,
    }));
  }
}

export const demoAuth = DemoAuthService.getInstance();
