/** Domain entity for the signed-in user (non-null fields with defaults). */
export interface User {
  readonly id: number;
  readonly username: string;
  readonly email: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly image: string;
}
