import { TestBed } from '@angular/core/testing';

import { GetLanguageDataService } from './get-language-data.service';

describe('GetLanguageDataService', () => {
  let service: GetLanguageDataService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GetLanguageDataService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
