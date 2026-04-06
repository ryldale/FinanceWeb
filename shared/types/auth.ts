export type AuthCredentials = {
  email: string;
  password: string;
};

export type SignUpData = AuthCredentials & {
  fullname: string;
};

