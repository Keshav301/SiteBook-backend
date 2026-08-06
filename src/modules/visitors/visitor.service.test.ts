import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { getVisitorSummary } from './visitor.service.js';
import { Visitor } from './visitor.model.js';

// Mock the Mongoose model
vi.mock('./visitor.model.js', () => ({
  Visitor: {
    countDocuments: vi.fn(),
  },
}));

describe('Visitor Service - getVisitorSummary', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Freeze time so our "today" and "8 hours ago" calculations are always identical
    vi.useFakeTimers(); 
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should correctly calculate on-site, today, and overstaying counts', async () => {
    // Set a fixed date/time for the test environment
    const mockNow = new Date('2026-08-07T14:00:00Z');
    vi.setSystemTime(mockNow);

    const mockOrgId = 'org-123';

    // Mock the responses for the three countDocuments calls in order
    const mockedCountDocuments = vi.mocked(Visitor.countDocuments);
    mockedCountDocuments
      .mockResolvedValueOnce(5)  // 1st call: onSiteNow
      .mockResolvedValueOnce(12) // 2nd call: checkedInToday
      .mockResolvedValueOnce(2); // 3rd call: overstaying

    // Execute the service function
    const result = await getVisitorSummary(mockOrgId);

    // Assert the final formatted output
    expect(result).toEqual({
      onSiteNow: 5,
      checkedInToday: 12,
      overstaying: 2,
    });

    // Assert that the database was called exactly 3 times
    expect(mockedCountDocuments).toHaveBeenCalledTimes(3);

    // Assert that the overstay logic correctly calculated 8 hours ago
    const expectedEightHoursAgo = new Date('2026-08-07T06:00:00Z');
    
    expect(mockedCountDocuments).toHaveBeenNthCalledWith(3, {
      organizationId: mockOrgId,
      checkOutTime: null,
      checkInTime: { $lt: expectedEightHoursAgo }
    });
  });
});
