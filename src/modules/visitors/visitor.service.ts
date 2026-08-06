import { Visitor } from './visitor.model.js';

export const createVisitorRecord = async (data: any) => {
    return await Visitor.create(data);
};

export const markVisitorCheckedOut = async (id: string, organizationId: string) => {
    return await Visitor.findOneAndUpdate(
        { _id: id, organizationId },
        { checkOutTime: new Date() },
        { new: true }
    );
};

export const updateVisitorRecord = async (id: string, organizationId: string, updateData: any) => {
    return await Visitor.findOneAndUpdate(
        { _id: id, organizationId },
        { $set: updateData },
        { new: true }
    );
};

export const getVisitors = async (
  organizationId: string,
  filters: { q?: string; status?: 'active' | 'completed'; hostId?: string },
  page: number = 1,
  limit: number = 10
) => {
  const query: any = { organizationId };

  if (filters.q) {
    query.$or = [
      { fullName: { $regex: filters.q, $options: 'i' } },
      { company: { $regex: filters.q, $options: 'i' } }
    ];
  }

  if (filters.status === 'active') {
    query.checkOutTime = null;
  } else if (filters.status === 'completed') {
    query.checkOutTime = { $ne: null };
  }

  if (filters.hostId) {
    query.hostId = filters.hostId;
  }

  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    Visitor.find(query)
      .sort({ checkInTime: -1 })
      .skip(skip)
      .limit(limit)
      .populate('hostId', 'name email'),
    Visitor.countDocuments(query)
  ]);

  return {
    data,
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit)
    }
  };
};

export const getVisitorSummary = async (organizationId: string) => {
  const now = new Date();
  
  const startOfToday = new Date(now);
  startOfToday.setHours(0, 0, 0, 0);
  
  const eightHoursAgo = new Date(now.getTime() - 8 * 60 * 60 * 1000);

  const [onSiteNow, checkedInToday, overstaying] = await Promise.all([
    Visitor.countDocuments({ organizationId, checkOutTime: null }),
    Visitor.countDocuments({ organizationId, checkInTime: { $gte: startOfToday } }),
    Visitor.countDocuments({ organizationId, checkOutTime: null, checkInTime: { $lt: eightHoursAgo } })
  ]);

  return { onSiteNow, checkedInToday, overstaying };
};