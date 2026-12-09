import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Login } from './login';
import { Authentication } from './authentication';

const authentication = {
  authentUser: vi.fn(),
};

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;

  // getting the elements
  let buttonElement: any;
  let loginElement: any;
  let passwordElement: any;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Login],
      providers: [
        {
          provide: Authentication,
          useValue: authentication,
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    await fixture.whenStable();

    // getting the elements
    buttonElement = fixture.nativeElement.querySelector('button');
    loginElement = fixture.nativeElement.querySelector('input#login');
    passwordElement = fixture.nativeElement.querySelector('input#password');
  });

  const updateForm = async (username: string, password: string): Promise<void> => {
    // setting a value
    loginElement.value = username;
    passwordElement.value = password;
    // trigger an event
    loginElement.dispatchEvent(new Event('input'));
    passwordElement.dispatchEvent(new Event('input'));
    // Ask Angular to detect changes
    await fixture.whenStable();
  };

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should disable login button on creation', () => {
    const element = fixture.nativeElement;
    expect(element.querySelector('button').disabled).toBeTruthy();
  });

  it('should activate login button when form is valid', async () => {
    expect(buttonElement.disabled).toBeTruthy();
    await updateForm('login', 'password');
    expect(buttonElement.disabled).toBeFalsy();
  });

  it('calls the service with the form values', async () => {
    authentication.authentUser.mockReturnValue({});
    await updateForm('me@example.org', 'secret');
    buttonElement.click();
    expect(authentication.authentUser).toHaveBeenCalledWith('me@example.org', 'secret');
  });
});
