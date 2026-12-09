import { Service } from '@angular/core';

@Service()
export class Authentication {
  authentUser(login: string, password: string): any {
    console.log('from service');
    return {
      userId: 1,
      login: login,
      lastname: 'Doe',
      firstname: 'John',
    };
  }
}
