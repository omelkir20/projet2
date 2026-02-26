import { courses, type Course, messages, type Message, type InsertMessage } from "@shared/schema";

export interface IStorage {
  getCourses(): Promise<Course[]>;
  getCourse(id: number): Promise<Course | undefined>;
  getMessages(): Promise<Message[]>;
  addMessage(msg: InsertMessage): Promise<Message>;
  clearMessages(): Promise<void>;
}

export class MemStorage implements IStorage {
  private courses: Map<number, Course>;
  private messages: Map<number, Message>;
  private currentMessageId: number;

  constructor() {
    this.courses = new Map();
    this.messages = new Map();
    this.currentMessageId = 1;

    // Seed courses
    const seedCourses: Course[] = [
      {
        id: 1,
        title: "Introduction à React",
        description: "Apprenez les bases de React, les composants, et les hooks.",
        imageUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800",
        isFree: true,
        price: 0,
        lessons: [
          { title: "Introduction et installation", duration: "15 min" },
          { title: "Création de votre premier composant", duration: "25 min" },
          { title: "Comprendre useState", duration: "30 min" }
        ]
      },
      {
        id: 2,
        title: "Maîtrise de Next.js",
        description: "Développement fullstack avancé avec Next.js et Server Components.",
        imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
        isFree: false,
        price: 4900,
        lessons: [
          { title: "App Router vs Pages Router", duration: "20 min" },
          { title: "Data fetching avancé", duration: "45 min" },
          { title: "Déploiement en production", duration: "35 min" }
        ]
      },
      {
        id: 3,
        title: "Design System avec Tailwind CSS",
        description: "Créez des interfaces magnifiques et responsives rapidement.",
        imageUrl: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=800",
        isFree: true,
        price: 0,
        lessons: [
          { title: "Les bases de l'utility-first", duration: "20 min" },
          { title: "Responsive design", duration: "30 min" },
          { title: "Composants personnalisés", duration: "25 min" }
        ]
      }
    ];

    seedCourses.forEach(c => this.courses.set(c.id, c));
  }

  async getCourses(): Promise<Course[]> {
    return Array.from(this.courses.values());
  }

  async getCourse(id: number): Promise<Course | undefined> {
    return this.courses.get(id);
  }

  async getMessages(): Promise<Message[]> {
    return Array.from(this.messages.values());
  }

  async addMessage(msg: InsertMessage): Promise<Message> {
    const id = this.currentMessageId++;
    const message: Message = { ...msg, id };
    this.messages.set(id, message);
    return message;
  }

  async clearMessages(): Promise<void> {
    this.messages.clear();
  }
}

export const storage = new MemStorage();
