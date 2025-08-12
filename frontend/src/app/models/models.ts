export interface Landing {
  _id?: string;
  name: string;
  title: string;
  tagline: string;
  isDeleted?: boolean;
  createdAt?: Date;
}

export interface AboutMe {
  _id?: string;
  image: string;
  info: string;
  isDeleted?: boolean;
  createdAt?: Date;
}

export interface Education {
  _id?: string;
  universityName: string;
  startingYear: number;
  endingYear: number;
  major: string;
  studying: string;
  createdAt?: Date;
  isDeleted?: boolean;
}

export interface Project {
  _id?: string;
  projectImage: string;
  projectTitle: string;
  projectDescription: string;
  technology: any;
  createdAt?: Date;
  isDeleted?: boolean;
}

export interface Contact {
  _id?: string;
  name: string;
  email: string;
  message: string;
  createdAt?: Date;
  isDeleted?: boolean;
}
