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

        // Base specific visitors to ensure we have overstaying, checked-out, and active examples
        const baseVisitors = [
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
                checkInTime: nineHoursAgo, // Overstaying
                checkOutTime: null,
                organizationId: org1._id,
            },
            {
                fullName: 'Amit Patel',
                company: 'HCL Technologies',
                hostId: users[0]!._id,
                purpose: 'Delivery',
                badgeNumber: 'V-003',
                checkInTime: fourHoursAgo,
                checkOutTime: threeHoursAgo, // Checked Out
                organizationId: org1._id,
            },
            {
                fullName: 'Sneha Desai',
                company: 'Tech Mahindra',
                hostId: users[3]!._id, // Visiting Vikram (TCS)
                purpose: 'Interview',
                badgeNumber: 'S-101',
                checkInTime: new Date(),
                checkOutTime: null,
                organizationId: org2._id,
            }
        ];

        // Generate 25 more random visitors for Reliance to demonstrate pagination
        const generatedVisitors = Array.from({ length: 25 }).map((_, i) => ({
            fullName: `Test Visitor ${i + 1}`,
            company: ['Google', 'Microsoft', 'Amazon', 'Meta', 'Netflix'][i % 5],
            hostId: users[Math.floor(Math.random() * 3)]!._id, // Random Reliance host (0, 1, or 2)
            purpose: ['Meeting', 'Interview', 'Delivery', 'Maintenance'][i % 4],
            badgeNumber: `V-${100 + i}`,
            checkInTime: new Date(Date.now() - (Math.random() * 10 * 60 * 60 * 1000)), // Random time within last 10 hours
            checkOutTime: Math.random() > 0.5 ? new Date(Date.now() - (Math.random() * 2 * 60 * 60 * 1000)) : null, // 50% chance checked out
            organizationId: org1._id,
        }));

        await Visitor.insertMany([...baseVisitors, ...generatedVisitors]);

        console.log('Database seeded successfully.');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedDB();