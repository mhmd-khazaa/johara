export type ContactPayload = {
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  message: string;
};

export type ContactResponse = {
  status: string;
  message?: string;
  data?: any;
};
