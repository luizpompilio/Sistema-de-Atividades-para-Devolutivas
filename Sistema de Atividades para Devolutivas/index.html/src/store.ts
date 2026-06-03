import { SubmissionData, User } from "./types";

const SUBMISSIONS_KEY = "raiox_submissions";
const USERS_KEY = "raiox_users";
const CURRENT_USER_KEY = "raiox_current_user";

export const store = {
  // Users
  getUsers: (): User[] => {
    try {
      const data = localStorage.getItem(USERS_KEY);
      if (!data) {
        // Initialize admin
        const initialAdmin: User = {
          id: "admin-1",
          nomeEmpresa: "Sebrae Admin",
          nomeResponsavel: "Administrador",
          cnpj: "00000000000000",
          telefone: "00000000000",
          email: "admin@sebrae.com",
          password: "admin",
          role: "admin",
          createdAt: new Date().toISOString()
        };
        localStorage.setItem(USERS_KEY, JSON.stringify([initialAdmin]));
        return [initialAdmin];
      }
      return JSON.parse(data);
    } catch (e) {
      return [];
    }
  },
  
  saveUser: (user: User) => {
    const users = store.getUsers();
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },

  getCurrentUser: (): User | null => {
    try {
      const data = localStorage.getItem(CURRENT_USER_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  setCurrentUser: (user: User | null) => {
    if (user) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(CURRENT_USER_KEY);
    }
  },

  // Submissions
  getSubmissions: (): SubmissionData[] => {
    try {
      const data = localStorage.getItem(SUBMISSIONS_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error("Failed to load submissions", e);
      return [];
    }
  },
  
  saveSubmission: (submission: SubmissionData) => {
    const submissions = store.getSubmissions();
    submissions.push(submission);
    localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(submissions));
  },
  
  updateSubmission: (id: string, updates: Partial<SubmissionData>) => {
    const submissions = store.getSubmissions();
    const index = submissions.findIndex(s => s.id === id);
    if (index > -1) {
      submissions[index] = { ...submissions[index], ...updates };
      localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(submissions));
    }
  }
};
