import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

it('renders unauthenticated navigation', async () => {
  await TestBed.configureTestingModule({ imports: [App], providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()] })
    .compileComponents();
  const fixture = TestBed.createComponent(App);
  await fixture.whenStable();
  const nav = fixture.nativeElement.querySelector('nav').textContent;

  expect(nav).toContain('Login');
  expect(nav).toContain('Register');
  expect(nav).not.toContain('People');
});
