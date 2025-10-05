export type ProjectType = {
  id: string;
  title: string;
  slug: string;
  description: string;
  features: string[];
  tech: string[];
  thumbnail: string;
  liveLink: string;
  gitBackendLink: string;
  gitForntendLink: string;
  createdAt: Date;
  updatedAt: Date;
};

export interface UserType {
  id: string;
  name: string;
  email: string;
  image: string;
  role: "ADMIN";
  createdAt: string;
  updatedAt: string;
}
