import mongoose from 'mongoose';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from '../config/db.js';

// Models
import User from '../models/BaseUser.js';
import { Role } from '../models/Roles.js';
import { Blog } from '../models/Blog.js';
import { Service } from '../models/Service.js';
import { Project } from '../models/Project.js';
import { Testimonial } from '../models/Testimonial.js';
import { Job } from '../models/Job.js';
import { Team } from '../models/Team.js';
import { TempData } from '../models/TempData.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    console.log('🗑️ Clearing existing data...');
    await User.deleteMany();
    await Blog.deleteMany();
    await Service.deleteMany();
    await Project.deleteMany();
    await Testimonial.deleteMany();
    await Job.deleteMany();
    await Team.deleteMany();

    // 1. Create default admin user
    console.log('👤 Creating admin user...');
    const role = await Role.create({
      name: 'admin',
    });
    const admin = await User.create({
      name: 'admin guy',
      email: 'admin@nooralnajah.com',
      password: 'Password123!',
      role: role._id,
    });

    // 2. Load data from JSON files
    const blogsData = JSON.parse(
      fs.readFileSync(path.join(__dirname, 'blogs.json'), 'utf-8')
    );
    const servicesData = JSON.parse(
      fs.readFileSync(path.join(__dirname, 'services.json'), 'utf-8')
    );
    const projectsData = JSON.parse(
      fs.readFileSync(path.join(__dirname, 'projects.json'), 'utf-8')
    );
    const testimonialsData = JSON.parse(
      fs.readFileSync(path.join(__dirname, 'testimonials.json'), 'utf-8')
    );
    const jobsData = JSON.parse(
      fs.readFileSync(path.join(__dirname, 'jobs.json'), 'utf-8')
    );
    const teamsData = JSON.parse(
      fs.readFileSync(path.join(__dirname, 'teams.json'), 'utf-8')
    );
    const rolesData = JSON.parse(
      fs.readFileSync(path.join(__dirname, 'roles.json'), 'utf-8')
    );
    const tempDatas = JSON.parse(
      fs.readFileSync(path.join(__dirname, 'tempdatas.json'), 'utf-8')
    );

    // 3. Insert Services first to get IDs
    console.log('🛠️ Seeding services...');
    const seededServices = await Service.insertMany(servicesData);

    // 4. Insert Projects (link to services)
    console.log('🚀 Seeding projects...');
    const projectsWithServices = projectsData.map((project, index) => ({
      ...project,
      serviceType: seededServices[index % seededServices.length]._id,
    }));
    await Project.insertMany(projectsWithServices);

    console.log('⭐ Seeding testimonials...');
    await Testimonial.insertMany(testimonialsData);

    // 5. Insert Blogs (attach author)
    console.log('📝 Seeding blogs...');
    const blogsWithAuthor = blogsData.map(blog => ({
      ...blog,
      author: admin._id,
    }));
    await Blog.insertMany(blogsWithAuthor);

    // 6. Insert Jobs
    console.log('💼 Seeding jobs...');
    await Job.insertMany(jobsData);

    // 7. Insert Teams
    console.log('👥 Seeding teams...');
    await Team.insertMany(teamsData);

    //8. Insert Roles
    console.log(' Seeding Roles...');
    await Role.insertMany(rolesData);

    //9. Insert Temdatat

    await TempData.insertMany(tempDatas);

    console.log('✅ Seeding completed successfully!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error seeding data: ${error.message}`);
    process.exit(1);
  }
};

seedData();
