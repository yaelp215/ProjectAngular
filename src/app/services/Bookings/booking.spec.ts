import { TestBed } from '@angular/core/testing';

import { ServiceBooking } from './booking';

describe('Booking', () => {
  let service: ServiceBooking;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceBooking);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
