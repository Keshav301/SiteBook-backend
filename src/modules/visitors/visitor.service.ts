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