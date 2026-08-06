import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { Organization } from '../modules/organizations/organization.model.js';
import { User } from '../modules/users/user.model.js';
import { Visitor } from '../modules/visitors/visitor.model.js';
import { config } from '../core/config.js';

const seedDB = async () => {
    try {
        await mongoose.connect(config.MONGO_URI);
        console.log('Connected to database for seeding...');

        await Organization.deleteMany({});
        await User.deleteMany({});
        await Visitor.deleteMany({});
        console.log('Cleared existing data.');

        const org1 = await Organization.create({ name: 'Reliance Industries' });
        const org2 = await Organization.create({ name: 'Tata Consultancy Services' });

        const passwordHash = await bcrypt.hash('123456', 10);

        const users = await User.insertMany([
            {
                email: 'admin@reliance.com',
                passwordHash,
                name: 'Aarav Admin',
                role: 'admin',
                organizationId: org1._id,
            },
            {
                email: 'viewer1@reliance.com',
                passwordHash,
                name: 'Ravi Viewer',
                role: 'viewer',
                organizationId: org1._id,
            },
            {
                email: 'viewer2@reliance.com',
                passwordHash,
                name: 'Priya Viewer',
                role: 'viewer',
                organizationId: org1._id,
            },
            {
                email: 'admin@tcs.com',
                passwordHash,
                name: 'Vikram Admin',
                role: 'admin',
                organizationId: org2._id,
            },
            {
                email: 'viewer1@tcs.com',
                passwordHash,
                name: 'Neha Viewer',
                role: 'viewer',
                organizationId: org2._id,
            },
            {
                email: 'viewer2@tcs.com',
                passwordHash,
                name: 'Karan Viewer',
                role: 'viewer',
                organizationId: org2._id,
            }
        ]);

        const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
        const nineHoursAgo = new Date(Date.now() - 9 * 60 * 60 * 1000);
        const threeHoursAgo = new Date(Date.now() - 3 * 60 * 60 * 1000);
        const fourHoursAgo = new Date(Date.now() - 4 * 60 * 60 * 1000);

        await Visitor.insertMany([
            {
                fullName: 'Rahul Sharma',
                company: 'Infosys',
                hostId: users[0]!._id, // Visiting Aarav
                purpose: 'Maintenance',
                badgeNumber: 'V-001',
                checkInTime: oneHourAgo,
                checkOutTime: null,
                organizationId: org1._id,
            },
            {
                fullName: 'Anjali Gupta',
                company: 'Wipro',
                hostId: users[1]!._id, // Visiting Ravi
                purpose: 'Meeting',
                badgeNumber: 'V-002',
                checkInTime: nineHoursAgo,
                checkOutTime: null,
                organizationId: org1._id,
            },
            {
                fullName: 'Amit Patel',
                company: 'HCL Technologies',
                hostId: users[0]!._id, // Visiting Aarav
                purpose: 'Delivery',
                badgeNumber: 'V-003',
                checkInTime: fourHoursAgo,
                checkOutTime: threeHoursAgo,
                organizationId: org1._id,
            },
            {
                fullName: 'Sneha Desai',
                company: 'Tech Mahindra',
                hostId: users[3]!._id, // Visiting Vikram
                purpose: 'Interview',
                badgeNumber: 'S-101',
                checkInTime: new Date(),
                checkOutTime: null,
                organizationId: org2._id,
            },
            {
                fullName: 'Karan Singh',
                company: 'L&T',
                hostId: users[4]!._id, // Visiting Neha
                purpose: 'Contract signing',
                badgeNumber: 'S-102',
                checkInTime: threeHoursAgo,
                checkOutTime: null,
                organizationId: org2._id,
            }
        ]);

        console.log('Database seeded successfully.');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDB();