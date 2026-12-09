import { TestBed } from '@angular/core/testing';
import { Authentication } from './authentication';

describe('Authentication', () => {
  let service: Authentication;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Authentication);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should user exist', () => {
    expect(service.authentUser('user1', 'password1')).toBeTruthy();
  });
});
