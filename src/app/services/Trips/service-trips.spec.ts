import { TestBed } from '@angular/core/testing';

import { ServiceTrips } from '../Trips/service-trips'

describe('ServiceTrips', () => {
  let service: ServiceTrips;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceTrips);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
